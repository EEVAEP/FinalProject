import React from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Login from '../../modules/Login';
import { ROUTES } from '../../preference/StaticVariables';
import { theme } from '../../theme';
import { useAuth } from '../Context/AuthContext';
import TabStack from './TabStack';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <View style={styles.logo}><Ionicons name="checkbox-outline" size={26} color={theme.colors.card} /></View>
        <Text style={styles.title}>SiteCheck</Text>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name={ROUTES.MAIN_TABS} component={TabStack} />
        ) : (
          <Stack.Screen name={ROUTES.LOGIN} component={Login} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
    gap: theme.spacing.card,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
  },
  title: { color: theme.colors.text, fontSize: theme.fontSizes.name, fontWeight: '700' },
});

export default Navigation;
