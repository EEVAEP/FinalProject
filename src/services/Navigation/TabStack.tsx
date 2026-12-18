import React from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../../modules/Home';
import Profile from '../../modules/Profile';
import { ROUTES } from '../../preference/StaticVariables';
import { theme } from '../../theme';
import InspectionsStack from './InspectionsStack';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

type IconProps = { focused: boolean; color: string; size: number };

const homeIcon = ({ focused, color, size }: IconProps) => <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={size} />;
const inspectionsIcon = ({ focused, color, size }: IconProps) => <Ionicons name={focused ? 'document-text' : 'document-text-outline'} color={color} size={size} />;
const profileIcon = ({ focused, color, size }: IconProps) => <Ionicons name={focused ? 'person' : 'person-outline'} color={color} size={size} />;

const TabStack = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.mutedText,
      tabBarStyle: { backgroundColor: theme.colors.card, borderTopColor: theme.colors.border },
      tabBarLabelStyle: { fontSize: theme.fontSizes.small, fontWeight: '600' },
      tabBarItemStyle: { paddingVertical: theme.spacing.small },
    }}>
    <Tab.Screen
      name={ROUTES.HOME_TAB}
      component={Home}
      options={{
        title: 'Home',
        tabBarIcon: homeIcon,
      }}
    />
    <Tab.Screen
      name={ROUTES.INSPECTIONS_TAB}
      component={InspectionsStack}
      options={({ route }) => ({
        title: 'Inspections',
        tabBarIcon: inspectionsIcon,
        tabBarStyle: getFocusedRouteNameFromRoute(route) === ROUTES.CHECKLIST_FORM
          ? { display: 'none' }
          : { backgroundColor: theme.colors.card, borderTopColor: theme.colors.border },
      })}
    />
    <Tab.Screen
      name={ROUTES.PROFILE_TAB}
      component={Profile}
      options={{
        title: 'Profile',
        tabBarIcon: profileIcon,
      }}
    />
  </Tab.Navigator>
);

export default TabStack;
