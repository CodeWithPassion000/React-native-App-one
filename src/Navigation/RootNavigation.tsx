import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { NavigatorScreenParams } from '@react-navigation/native';
import TabsNavigator, { TabsStackParams } from './TabNavigation';

export type RootStackParams = {
  TabsStack: NavigatorScreenParams<TabsStackParams>;
};

const RootStack = createNativeStackNavigator<RootStackParams>();

export type RootStackScreenProps<T extends keyof RootStackParams> =
  NativeStackScreenProps<RootStackParams, T>;

const RootNavigator = () => (
  <RootStack.Navigator>
    <RootStack.Screen
      name="TabsStack"
      component={TabsNavigator}
      options={{ headerShown: false }}
    />
  </RootStack.Navigator>
);

export default RootNavigator;
