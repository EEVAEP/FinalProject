import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.screen },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: theme.spacing.section },
  greeting: { color: theme.colors.mutedText, fontSize: theme.fontSizes.greeting },
  name: { color: theme.colors.text, fontSize: theme.fontSizes.name, fontWeight: '700' },
  message: { color: theme.colors.mutedText, fontSize: theme.fontSizes.body, marginTop: 40 },
});

export default styles;
