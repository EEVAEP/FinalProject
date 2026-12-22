import React from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { Image, Pressable, Text, View } from 'react-native';
import { theme } from '../../../theme';
import type { Inspection } from '../../../types/Inspection';
import styles from '../style';

const InspectionRow = ({ inspection, onPress }: { inspection: Inspection; onPress: () => void }) => (
  <Pressable style={styles.row} onPress={onPress}>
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

export default InspectionRow;
