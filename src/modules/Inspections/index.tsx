import React, { useMemo } from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { FlashList } from '@shopify/flash-list';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../preference/StaticVariables';
import type { InspectionsStackParamList } from '../../services/Navigation/types';
import { theme } from '../../theme';
import type { Inspection } from '../../types/Inspection';
import useInspections from './hooks/useInspections';
import styles from './style';

type ListItem = { type: 'heading'; title: string; count: number } | { type: 'inspection'; inspection: Inspection };

const Inspections = () => {
  const navigation = useNavigation<NativeStackNavigationProp<InspectionsStackParamList>>();
  const { inspections, error, loaded, refreshing, reload, refresh } = useInspections();
  const data = useMemo<ListItem[]>(() => {
    const ordered = [...inspections].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const drafts = ordered.filter(item => item.status === 'draft');
    const submitted = ordered.filter(item => item.status === 'submitted');
    return [
      ...(drafts.length ? [{ type: 'heading' as const, title: 'IN PROGRESS', count: drafts.length }, ...drafts.map(inspection => ({ type: 'inspection' as const, inspection }))] : []),
      ...(submitted.length ? [{ type: 'heading' as const, title: 'SUBMITTED', count: submitted.length }, ...submitted.map(inspection => ({ type: 'inspection' as const, inspection }))] : []),
    ];
  }, [inspections]);

  const openNew = () => navigation.navigate(ROUTES.CHECKLIST_FORM, { mode: 'new' });
  const renderItem = ({ item }: { item: ListItem }) => {
    if (item.type === 'heading') {
      return <Text style={styles.groupTitle}>{item.title} · {item.count}</Text>;
    }
    const inspection = item.inspection;
    return (
      <Pressable
        style={styles.row}
        onPress={() => navigation.navigate(ROUTES.CHECKLIST_FORM, { mode: inspection.status === 'draft' ? 'draft' : 'preview', id: inspection.id })}>
        {inspection.photos[0]
          ? <Image source={{ uri: `file://${inspection.photos[0]}` }} style={styles.thumbnail} />
          : <View style={styles.thumbnailPlaceholder}><Ionicons name="image-outline" size={20} color={theme.colors.mutedText} /></View>}
        <View style={styles.rowContent}>
          <Text style={styles.rowTitle} numberOfLines={1}>{inspection.site.trim() || 'No site yet'}</Text>
          <Text style={styles.rowSubtitle} numberOfLines={1}>
            {inspection.safe === null ? 'Not answered yet' : inspection.safe ? 'Safe' : 'Not safe'} · {new Date(inspection.updatedAt).toLocaleString()}
          </Text>
        </View>
        <View style={[styles.statusPill, inspection.status === 'draft' ? styles.draftPill : styles.submittedPill]}>
          <Text style={[styles.statusText, inspection.status === 'draft' ? styles.draftText : styles.submittedText]}>
            {inspection.status === 'draft' ? 'In progress' : 'Submitted'}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Inspections</Text>
      <Text style={styles.count}>{inspections.filter(item => item.status === 'draft').length} in progress · {inspections.filter(item => item.status === 'submitted').length} submitted</Text>
      {error ? (
        <View style={styles.empty}>
          <View style={[styles.iconCircle, styles.errorCircle]}><Ionicons name="alert-circle-outline" size={28} color={theme.colors.error} /></View>
          <Text style={styles.emptyTitle}>Couldn't read your inspections</Text>
          <Text style={styles.emptyText}>The inspections saved on this phone couldn't be read. Try again.</Text>
          <Pressable style={styles.outlineButton} onPress={reload}><Text style={styles.outlineText}>Try again</Text></Pressable>
        </View>
      ) : loaded && inspections.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.iconCircle}><Ionicons name="document-text-outline" size={28} color={theme.colors.primary} /></View>
          <Text style={styles.emptyTitle}>No inspections yet</Text>
          <Text style={styles.emptyText}>Inspections you start or submit show up here.</Text>
          <Pressable style={styles.primaryButton} onPress={openNew}><Text style={styles.primaryText}>+ Start your first inspection</Text></Pressable>
        </View>
      ) : (
        <FlashList
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.type === 'heading' ? item.title : item.inspection.id}
          getItemType={item => item.type}
          refreshing={refreshing}
          onRefresh={refresh}
          contentContainerStyle={styles.listContent}
        />
      )}
      {!error && inspections.length > 0 && (
        <Pressable style={styles.newButton} onPress={openNew}><Text style={styles.primaryText}>+ New inspection</Text></Pressable>
      )}
    </SafeAreaView>
  );
};

export default Inspections;
