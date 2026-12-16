import React from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme';
import styles from './style';

const Inspections = () => (
  <SafeAreaView style={styles.screen}>
    <Text style={styles.title}>Inspections</Text>
    <View style={styles.empty}>
      <View style={styles.iconCircle}>
        <Ionicons name="document-text-outline" size={28} color={theme.colors.primary} />
      </View>
      <Text style={styles.emptyTitle}>No inspections yet</Text>
      <Text style={styles.emptyText}>Inspections you start or submit show up here.</Text>
    </View>
  </SafeAreaView>
);

export default Inspections;
