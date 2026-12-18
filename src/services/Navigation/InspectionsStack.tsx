import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Inspections from '../../modules/Inspections';
import { ROUTES } from '../../preference/StaticVariables';
import type { InspectionsStackParamList } from './types';

const Stack = createNativeStackNavigator<InspectionsStackParamList>();

const InspectionsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={ROUTES.INSPECTION_LIST} component={Inspections} />
  </Stack.Navigator>
);

export default InspectionsStack;
