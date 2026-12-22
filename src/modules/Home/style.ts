import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.screen, paddingBottom: theme.spacing.section },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: theme.spacing.section },
  greeting: { color: theme.colors.mutedText, fontSize: theme.fontSizes.greeting },
  name: { color: theme.colors.text, fontSize: theme.fontSizes.name, fontWeight: '700' },
  countRow: { flexDirection: 'row', gap: 8, marginTop: theme.spacing.section },
  countCard: {
    flex: 1, minHeight: 80, backgroundColor: theme.colors.card, borderColor: theme.colors.border,
    borderWidth: 1, borderRadius: theme.radius.card, padding: theme.spacing.card, justifyContent: 'center',
  },
  draftCount: { color: theme.colors.amber, fontSize: theme.fontSizes.statNumber, fontWeight: '700' },
  submittedCount: { color: theme.colors.green, fontSize: theme.fontSizes.statNumber, fontWeight: '700' },
  countLabel: { color: theme.colors.mutedText, fontSize: theme.fontSizes.small, marginTop: theme.spacing.small },
  newButton: {
    minHeight: theme.sizes.buttonHeight, marginTop: theme.spacing.screen, backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.card, alignItems: 'center', justifyContent: 'center',
  },
  newButtonText: { color: theme.colors.card, fontSize: theme.fontSizes.body, fontWeight: '700' },
  recentHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: theme.spacing.section, marginBottom: theme.spacing.card },
  recentTitle: { color: theme.colors.text, fontSize: theme.fontSizes.cardTitle, fontWeight: '700' },
  seeAll: { minWidth: 48, minHeight: 48, alignItems: 'flex-end', justifyContent: 'center' },
  seeAllText: { color: theme.colors.primary, fontSize: theme.fontSizes.body, fontWeight: '600' },
  message: { color: theme.colors.mutedText, fontSize: theme.fontSizes.body },
  messageCard: { backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.card, padding: theme.spacing.card },
  retryButton: { minHeight: 48, justifyContent: 'center', alignItems: 'flex-start' },
});

export default styles;
