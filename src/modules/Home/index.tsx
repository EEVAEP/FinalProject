import React from 'react';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../../components/Avatar';
import { ROUTES } from '../../preference/StaticVariables';
import { useAuth } from '../../services/Context/AuthContext';
import type { MainTabParamList } from '../../services/Navigation/types';
import { theme } from '../../theme';
import InspectionRow from '../Inspections/components/InspectionRow';
import useInspections from '../Inspections/hooks/useInspections';
import styles from './style';

const Home = () => {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const { user } = useAuth();
  const { inspections, error, loaded, reload } = useInspections();
  if (!user) {
    return null;
  }

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning.' : hour < 17 ? 'Good afternoon.' : 'Good evening.';
  const inProgress = inspections.filter(item => item.status === 'draft').length;
  const submitted = inspections.filter(item => item.status === 'submitted').length;
  const recent = [...inspections].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4);
  const openList = () => navigation.navigate(ROUTES.INSPECTIONS_TAB, { screen: ROUTES.INSPECTION_LIST });
  const openNew = () => navigation.navigate(ROUTES.INSPECTIONS_TAB, { screen: ROUTES.CHECKLIST_FORM, params: { mode: 'new' }, initial: false });

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{user.firstName || user.username}</Text>
          </View>
          <Avatar user={user} />
        </View>
        <View style={styles.countRow}>
          <Pressable style={styles.countCard} onPress={openList}>
            <Text style={styles.draftCount}>{inProgress}</Text>
            <Text style={styles.countLabel}>In progress</Text>
          </Pressable>
          <Pressable style={styles.countCard} onPress={openList}>
            <Text style={styles.submittedCount}>{submitted}</Text>
            <Text style={styles.countLabel}>Submitted</Text>
          </Pressable>
        </View>
        <Pressable style={styles.newButton} onPress={openNew}>
          <Text style={styles.newButtonText}>+  Start new inspection</Text>
        </Pressable>
        <View style={styles.recentHeader}>
          <Text style={styles.recentTitle}>Recent</Text>
          <Pressable style={styles.seeAll} onPress={openList}><Text style={styles.seeAllText}>See all</Text></Pressable>
        </View>
        {error ? (
          <View style={styles.messageCard}>
            <Text style={styles.message}>Couldn't read your inspections.</Text>
            <Pressable style={styles.retryButton} onPress={reload}><Text style={styles.seeAllText}>Try again</Text></Pressable>
          </View>
        ) : !loaded ? (
          <ActivityIndicator color={theme.colors.primary} />
        ) : recent.length === 0 ? (
          <Text style={styles.message}>No inspections yet</Text>
        ) : (
          recent.map(inspection => (
            <InspectionRow
              key={inspection.id}
              inspection={inspection}
              onPress={() => navigation.navigate(ROUTES.INSPECTIONS_TAB, {
                screen: ROUTES.CHECKLIST_FORM,
                params: { mode: inspection.status === 'draft' ? 'draft' : 'preview', id: inspection.id },
                initial: false,
              })}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
