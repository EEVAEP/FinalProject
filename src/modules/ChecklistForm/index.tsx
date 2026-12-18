import React, { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { launchCamera, launchImageLibrary, type ImagePickerResponse } from 'react-native-image-picker';
import { ActivityIndicator, Alert, BackHandler, Image, KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, ToastAndroid, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { deletePhoto, savePhoto } from '../../handler/Photo';
import { askCameraPermission, openCameraSettings } from '../../handler/Permission';
import { ROUTES } from '../../preference/StaticVariables';
import { useAuth } from '../../services/Context/AuthContext';
import type { InspectionsStackParamList } from '../../services/Navigation/types';
import { theme } from '../../theme';
import type { Inspection } from '../../types/Inspection';
import useInspections from '../Inspections/hooks/useInspections';
import styles from './style';

type Errors = { site: boolean; safe: boolean; photos: boolean };

const validateInspection = (inspection: Inspection): Errors => ({
  site: !inspection.site.trim(),
  safe: inspection.safe === null,
  photos: inspection.photos.length === 0,
});

const ChecklistForm = () => {
  const navigation = useNavigation<NativeStackNavigationProp<InspectionsStackParamList>>();
  const route = useRoute<RouteProp<InspectionsStackParamList, typeof ROUTES.CHECKLIST_FORM>>();
  const { user } = useAuth();
  const { inspections, loaded, error, saveInspection } = useInspections();
  const mode = route.params.mode;
  const isPreview = mode === 'preview';
  const isEdit = mode === 'edit';
  const now = new Date().toISOString();
  const [inspection, setInspection] = useState<Inspection>(() => ({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    userId: user?.id || 0,
    site: '',
    safe: null,
    photos: [],
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  }));
  const [ready, setReady] = useState(mode === 'new');
  const [errors, setErrors] = useState<Errors>({ site: false, safe: false, photos: false });
  const [saving, setSaving] = useState(false);
  const [picking, setPicking] = useState(false);
  const original = useRef<Inspection | null>(null);
  const newPhotos = useRef<string[]>([]);
  const initialized = useRef(false);
  const busy = useRef(false);

  useEffect(() => {
    if (mode === 'new' || !loaded || initialized.current) {
      return;
    }
    const saved = inspections.find(item => item.id === route.params.id);
    if (saved) {
      setInspection(saved);
      original.current = saved;
    }
    initialized.current = true;
    setReady(true);
  }, [inspections, loaded, mode, route.params.id]);

  const changed = original.current
    ? inspection.site !== original.current.site || inspection.safe !== original.current.safe || JSON.stringify(inspection.photos) !== JSON.stringify(original.current.photos)
    : !!inspection.site || inspection.safe !== null || inspection.photos.length > 0;

  const cleanupNewPhotos = async () => {
    await Promise.all(newPhotos.current.map(path => deletePhoto(path).catch(error => console.log('Could not delete new photo:', error))));
    newPhotos.current = [];
  };

  const save = async (status: 'draft' | 'submitted') => {
    if (busy.current || !user) {
      return;
    }
    busy.current = true;
    setSaving(true);
    const timestamp = new Date().toISOString();
    const next: Inspection = {
      ...inspection,
      userId: user.id,
      status,
      updatedAt: timestamp,
      ...(status === 'submitted' && !inspection.submittedAt ? { submittedAt: timestamp } : {}),
    };
    try {
      saveInspection(next);
      const removed = original.current?.photos.filter(path => !next.photos.includes(path)) || [];
      await Promise.all(removed.map(path => deletePhoto(path).catch(deleteError => console.log('Could not delete removed photo:', deleteError))));
      newPhotos.current = [];
      original.current = next;
      setInspection(next);
      ToastAndroid.show(isEdit ? 'Changes saved' : status === 'draft' ? 'Draft saved' : 'Inspection submitted', ToastAndroid.SHORT);
      if (isEdit) {
        navigation.setParams({ mode: 'preview', id: next.id });
      } else {
        navigation.goBack();
      }
    } catch (saveError) {
      console.log('Could not save inspection:', saveError);
      Alert.alert('Could not save inspection', 'Please try again.');
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  const handleSubmit = () => {
    const problems = validateInspection(inspection);
    setErrors(problems);
    if (Object.values(problems).some(Boolean)) {
      return;
    }
    save('submitted');
  };

  const handleBack = () => {
    if (saving || picking) {
      return;
    }
    if (isPreview) {
      navigation.goBack();
      return;
    }
    if (isEdit) {
      if (!changed) {
        navigation.setParams({ mode: 'preview', id: inspection.id });
        return;
      }
      Alert.alert('Discard changes?', 'Your submitted inspection will stay as it was.', [
        { text: 'Keep editing', style: 'cancel' },
        { text: 'Discard', style: 'destructive', onPress: () => { if (original.current) { setInspection(original.current); } navigation.setParams({ mode: 'preview', id: inspection.id }); } },
      ]);
      return;
    }
    if (!changed) {
      navigation.goBack();
      return;
    }
    Alert.alert('Save this inspection?', 'You can continue it later from In progress.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: async () => { await cleanupNewPhotos(); navigation.goBack(); } },
      { text: 'Save as draft', onPress: () => save('draft') },
    ]);
  };

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      handleBack();
      return true;
    });
    return () => subscription.remove();
  });

  const addPhotos = async (response: ImagePickerResponse) => {
    if (response.didCancel) {
      return;
    }
    if (response.errorCode || !response.assets?.length) {
      Alert.alert('Could not add photos', 'Please try again.');
      return;
    }
    const paths: string[] = [];
    try {
      for (const asset of response.assets) {
        if (asset.uri) {
          paths.push(await savePhoto(asset.uri));
        }
      }
      if (!paths.length) {
        throw new Error('No photo address');
      }
      newPhotos.current.push(...paths);
      setInspection(current => ({ ...current, photos: [...current.photos, ...paths] }));
      setErrors(current => ({ ...current, photos: false }));
    } catch (photoError) {
      console.log('Could not copy photos:', photoError);
      await Promise.all(paths.map(path => deletePhoto(path).catch(() => {})));
      Alert.alert('Could not add photos', 'Please try again.');
    }
  };

  const takePhoto = async () => {
    if (picking) {
      return;
    }
    setPicking(true);
    try {
      const permission = await askCameraPermission();
      if (permission === 'granted') {
        await addPhotos(await launchCamera({ mediaType: 'photo', saveToPhotos: false }));
      } else {
        Alert.alert('Camera is turned off', 'SiteCheck needs the camera to take inspection photos. You can still pick photos from the gallery.', [
          { text: 'Not now', style: 'cancel' },
          ...(permission === 'blocked' ? [{ text: 'Open settings', onPress: () => openCameraSettings().catch(() => Alert.alert('Could not open settings')) }] : []),
        ]);
      }
    } catch (photoError) {
      console.log('Could not open camera:', photoError);
      Alert.alert('Could not open camera', 'Please try again.');
    } finally {
      setPicking(false);
    }
  };

  const pickPhotos = async () => {
    if (picking) {
      return;
    }
    setPicking(true);
    try {
      await addPhotos(await launchImageLibrary({ mediaType: 'photo', selectionLimit: 0 }));
    } catch (photoError) {
      console.log('Could not open gallery:', photoError);
      Alert.alert('Could not open gallery', 'Please try again.');
    } finally {
      setPicking(false);
    }
  };

  const removePhoto = (path: string) => {
    Alert.alert('Remove this photo?', 'It will be removed from this inspection.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: async () => {
        if (newPhotos.current.includes(path)) {
          try {
            await deletePhoto(path);
            newPhotos.current = newPhotos.current.filter(item => item !== path);
          } catch (deleteError) {
            console.log('Could not remove photo:', deleteError);
            Alert.alert('Could not remove photo', 'Please try again.');
            return;
          }
        }
        setInspection(current => ({ ...current, photos: current.photos.filter(item => item !== path) }));
      } },
    ]);
  };

  if (!user || !ready) {
    return <SafeAreaView style={styles.screen}><ActivityIndicator style={styles.loading} color={theme.colors.primary} /></SafeAreaView>;
  }
  if (error || (mode !== 'new' && !original.current)) {
    return <SafeAreaView style={styles.screen}><Text style={styles.message}>This inspection couldn't be opened.</Text><Pressable onPress={() => navigation.goBack()}><Text style={styles.link}>Go back</Text></Pressable></SafeAreaView>;
  }

  const problemCount = Object.values(errors).filter(Boolean).length;
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleBack} accessibilityLabel="Back"><Ionicons name="arrow-back" size={24} color={theme.colors.text} /></Pressable>
        <Text style={styles.headerTitle}>{isPreview ? 'Inspection' : isEdit ? 'Edit inspection' : mode === 'draft' ? 'Continue inspection' : 'New inspection'}</Text>
        {isPreview && <Text style={styles.headerPill}>Submitted</Text>}
      </View>
      <KeyboardAvoidingView style={styles.body} behavior="height">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {mode !== 'new' && <Text style={styles.meta}>{inspection.status === 'draft' ? 'In progress' : 'Submitted'} · last saved {new Date(inspection.updatedAt).toLocaleString()}{isPreview ? ' · read only' : ''}</Text>}
          {problemCount > 0 && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorTitle}>{problemCount} {problemCount === 1 ? 'thing' : 'things'} to fix before you can submit</Text>
              <Text style={styles.errorText}>Fill in the site, pick Yes or No, and add at least one photo.</Text>
            </View>
          )}
          <View style={[styles.card, errors.site && styles.cardError]}>
            <View style={styles.sectionHeader}><Text style={styles.label}>Site</Text><Text style={styles.required}>Required</Text></View>
            <TextInput
              style={[styles.input, errors.site && styles.inputError, isPreview && styles.inputReadOnly]}
              value={inspection.site}
              onChangeText={site => { setInspection(current => ({ ...current, site })); if (site.trim()) { setErrors(current => ({ ...current, site: false })); } }}
              placeholder="For example Block A, Level 2"
              placeholderTextColor={theme.colors.mutedText}
              editable={!isPreview && !saving}
            />
            {errors.site && <Text style={styles.fieldError}>Enter the site</Text>}
          </View>
          <View style={[styles.card, errors.safe && styles.cardError]}>
            <View style={styles.sectionHeader}><Text style={styles.label}>Is the site safe?</Text><Text style={styles.required}>Required</Text></View>
            <View style={styles.answerRow}>
              {[true, false].map(value => (
                <Pressable key={String(value)} style={[styles.answer, inspection.safe === value && styles.answerSelected]} disabled={isPreview || saving} onPress={() => { setInspection(current => ({ ...current, safe: value })); setErrors(current => ({ ...current, safe: false })); }}>
                  <Text style={[styles.answerText, inspection.safe === value && styles.answerSelectedText]}>{inspection.safe === value ? '✓ ' : ''}{value ? 'Yes' : 'No'}</Text>
                </Pressable>
              ))}
            </View>
            {errors.safe && <Text style={styles.fieldError}>Pick Yes or No</Text>}
          </View>
          <View style={[styles.card, errors.photos && styles.cardError]}>
            <View style={styles.sectionHeader}><Text style={styles.label}>Photos</Text><Text style={styles.required}>Required</Text></View>
            <Text style={styles.hint}>At least one photo of the site</Text>
            {inspection.photos.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.photos}>
                {inspection.photos.map(path => (
                  <View key={path} style={styles.photoWrap}>
                    <Image source={{ uri: `file://${path}` }} style={styles.photo} />
                    {!isPreview && <Pressable style={styles.remove} onPress={() => removePhoto(path)} hitSlop={12} accessibilityLabel="Remove photo"><Ionicons name="close" size={16} color={theme.colors.card} /></Pressable>}
                  </View>
                ))}
              </ScrollView>
            )}
            {!isPreview && (
              <View style={styles.photoActions}>
                <Pressable style={styles.photoButton} onPress={takePhoto} disabled={picking || saving}><Ionicons name="camera-outline" size={18} color={theme.colors.primary} /><Text style={styles.photoButtonText}>Take photo</Text></Pressable>
                <Pressable style={styles.photoButton} onPress={pickPhotos} disabled={picking || saving}><Ionicons name="images-outline" size={18} color={theme.colors.primary} /><Text style={styles.photoButtonText}>From gallery</Text></Pressable>
              </View>
            )}
            {picking && <ActivityIndicator color={theme.colors.primary} />}
            {inspection.photos.length > 0 && <Text style={styles.hint}>{inspection.photos.length} photos. Scroll sideways to see them all.</Text>}
            {errors.photos && <Text style={styles.fieldError}>Add at least one photo</Text>}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        {isPreview ? (
          <Pressable style={styles.submitButton} onPress={() => navigation.setParams({ mode: 'edit', id: inspection.id })}><Text style={styles.submitText}>Edit</Text></Pressable>
        ) : isEdit ? (
          <Pressable style={styles.submitButton} disabled={saving || picking} onPress={() => save('submitted')}>{saving ? <ActivityIndicator color={theme.colors.card} /> : <Text style={styles.submitText}>Save changes</Text>}</Pressable>
        ) : (
          <>
            <Pressable style={styles.draftButton} disabled={saving || picking} onPress={() => save('draft')}><Text style={styles.draftText}>Save as draft</Text></Pressable>
            <Pressable style={styles.submitButton} disabled={saving || picking} onPress={handleSubmit}>{saving ? <ActivityIndicator color={theme.colors.card} /> : <Text style={styles.submitText}>Submit</Text>}</Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default ChecklistForm;
