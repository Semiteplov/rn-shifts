import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { ShiftListScreen } from '@screens/ShiftListScreen'
import { ShiftDetailsScreen } from '@screens/ShiftDetailsScreen'

export type RootStackParamList = {
  Shifts: undefined
  ShiftDetail: { id: string }
}

const Stack = createNativeStackNavigator<RootStackParamList>()

export const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Shifts" component={ShiftListScreen} options={{ title: 'Смены рядом' }} />
      <Stack.Screen
        name="ShiftDetail"
        component={ShiftDetailsScreen}
        options={{ title: 'Детали смены' }}
      />
    </Stack.Navigator>
  </NavigationContainer>
)
