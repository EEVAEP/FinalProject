import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.screen },
  title: { color: theme.colors.text, fontSize: theme.fontSizes.sectionTitle, fontWeight: '700', marginBottom: theme.spacing.screen },
  userCard: {
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.card,
    padding: theme.spacing.card,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userDetails: { marginLeft: theme.spacing.card, flex: 1 },
  name: { color: theme.colors.text, fontSize: theme.fontSizes.body, fontWeight: '700' },
  email: { color: theme.colors.mutedText, fontSize: theme.fontSizes.small, marginTop: theme.spacing.small },
  sectionLabel: {
    color: theme.colors.mutedText,
    fontSize: theme.fontSizes.small,
    fontWeight: '700',
    marginTop: theme.spacing.screen,
    marginBottom: theme.spacing.small,
  },
  appCard: { backgroundColor: theme.colors.card, borderColor: theme.colors.border, borderWidth: 1, borderRadius: theme.radius.card, paddingHorizontal: theme.spacing.card },
  appRow: { minHeight: theme.sizes.buttonHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomColor: theme.colors.border, borderBottomWidth: 1 },
  lastRow: { borderBottomWidth: 0 },
  rowLabel: { color: theme.colors.text, fontSize: theme.fontSizes.body },
  rowValue: { color: theme.colors.mutedText, fontSize: theme.fontSizes.body },
  logoutButton: {
    height: theme.sizes.buttonHeight,
    borderColor: theme.colors.error,
    borderWidth: 1,
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.screen,
  },
  logoutText: { color: theme.colors.error, fontSize: theme.fontSizes.button, fontWeight: '700' },
  errorText: { color: theme.colors.error, fontSize: theme.fontSizes.body, marginTop: theme.spacing.card },
  overlay: { flex: 1, backgroundColor: theme.colors.modalOverlay, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.screen },
  dialog: { width: '100%', backgroundColor: theme.colors.card, borderRadius: theme.radius.banner, padding: theme.spacing.section },
  dialogTitle: { color: theme.colors.text, fontSize: theme.fontSizes.sectionTitle, fontWeight: '700' },
  dialogText: { color: theme.colors.mutedText, fontSize: theme.fontSizes.body, marginTop: theme.spacing.card },
  dialogActions: { flexDirection: 'row', gap: theme.spacing.card, marginTop: theme.spacing.section },
  cancelButton: { flex: 1, height: theme.sizes.buttonHeight, borderRadius: theme.radius.card, alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: theme.colors.primary, fontSize: theme.fontSizes.button, fontWeight: '700' },
  confirmButton: { flex: 1, height: theme.sizes.buttonHeight, borderRadius: theme.radius.card, backgroundColor: theme.colors.error, alignItems: 'center', justifyContent: 'center' },
  confirmText: { color: theme.colors.card, fontSize: theme.fontSizes.button, fontWeight: '700' },
});

export default styles;
