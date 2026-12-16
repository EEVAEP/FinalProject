import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.screen },
  title: { color: theme.colors.text, fontSize: theme.fontSizes.sectionTitle, fontWeight: '700' },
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
  emptyTitle: { color: theme.colors.text, fontSize: theme.fontSizes.cardTitle, fontWeight: '700' },
  emptyText: { color: theme.colors.mutedText, fontSize: theme.fontSizes.body, textAlign: 'center', marginTop: theme.spacing.card },
});

export default styles;
