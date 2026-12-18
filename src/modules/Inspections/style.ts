import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.screen },
  title: { color: theme.colors.text, fontSize: theme.fontSizes.sectionTitle, fontWeight: '700' },
  count: { color: theme.colors.mutedText, fontSize: theme.fontSizes.small, marginTop: theme.spacing.small },
  listContent: { paddingBottom: 96 },
  groupTitle: { color: theme.colors.mutedText, fontSize: theme.fontSizes.small, fontWeight: '700', marginTop: theme.spacing.section, marginBottom: theme.spacing.card },
  row: {
    minHeight: 72, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.card,
    borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.card,
    padding: theme.spacing.card, marginBottom: theme.spacing.card,
  },
  thumbnail: { width: 48, height: 48, borderRadius: 8 },
  thumbnailPlaceholder: { width: 48, height: 48, borderRadius: 8, backgroundColor: theme.colors.border, alignItems: 'center', justifyContent: 'center' },
  rowContent: { flex: 1, marginLeft: theme.spacing.card },
  rowTitle: { color: theme.colors.text, fontSize: theme.fontSizes.body, fontWeight: '700' },
  rowSubtitle: { color: theme.colors.mutedText, fontSize: theme.fontSizes.small, marginTop: theme.spacing.small },
  statusPill: { paddingVertical: theme.spacing.small, paddingHorizontal: 8, borderRadius: theme.radius.pill, marginLeft: theme.spacing.small },
  draftPill: { backgroundColor: theme.colors.amberPill },
  submittedPill: { backgroundColor: theme.colors.greenPill },
  statusText: { fontSize: theme.fontSizes.small },
  draftText: { color: theme.colors.amber },
  submittedText: { color: theme.colors.green },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconCircle: {
    width: theme.sizes.emptyIcon,
    height: theme.sizes.emptyIcon,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.bluePill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.screen,
  },
  errorCircle: { backgroundColor: theme.colors.errorBackground },
  emptyTitle: { color: theme.colors.text, fontSize: theme.fontSizes.cardTitle, fontWeight: '700' },
  emptyText: { color: theme.colors.mutedText, fontSize: theme.fontSizes.body, textAlign: 'center', marginTop: theme.spacing.card },
  primaryButton: { minHeight: theme.sizes.buttonHeight, backgroundColor: theme.colors.primary, borderRadius: theme.radius.card, justifyContent: 'center', alignItems: 'center', paddingHorizontal: theme.spacing.screen, marginTop: theme.spacing.section },
  primaryText: { color: theme.colors.card, fontSize: theme.fontSizes.body, fontWeight: '700' },
  outlineButton: { minHeight: theme.sizes.buttonHeight, borderWidth: 1, borderColor: theme.colors.primary, borderRadius: theme.radius.card, justifyContent: 'center', alignItems: 'center', paddingHorizontal: theme.spacing.screen, marginTop: theme.spacing.section },
  outlineText: { color: theme.colors.primary, fontSize: theme.fontSizes.body, fontWeight: '700' },
  newButton: { position: 'absolute', right: theme.spacing.screen, bottom: theme.spacing.screen, minHeight: theme.sizes.buttonHeight, backgroundColor: theme.colors.primary, borderRadius: theme.radius.card, justifyContent: 'center', alignItems: 'center', paddingHorizontal: theme.spacing.screen, elevation: 4 },
});

export default styles;
