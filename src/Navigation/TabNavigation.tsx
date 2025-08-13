import {
  BottomTabScreenProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import HomeScreen from '../Screens/HomeScreen';
import { RootStackScreenProps } from './RootNavigation';
import CartScreen from '../Screens/CartScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import SettingScreen from '../Screens/SettingScreen';
export type TabsStackParams = {
  Home: undefined;
  Cart: undefined;
  Profile: undefined;
  Setting: undefined;
};

const TabsStack = createBottomTabNavigator<TabsStackParams>();

export type TabsStackScreenProps<T extends keyof TabsStackParams> =
  CompositeScreenProps<
    BottomTabScreenProps<TabsStackParams, T>,
    RootStackScreenProps<'TabsStack'>
  >;

const TabsNavigator = () => (
  <TabsStack.Navigator
    screenOptions={{ tabBarShowLabel: false, tabBarHideOnKeyboard: true }}
  >
    <TabsStack.Screen
      name="Home"
      component={HomeScreen}
      options={{ headerShown: false }}
    />

    <TabsStack.Screen
      name="Cart"
      component={CartScreen}
      options={{ headerShown: false }}
    />
    <TabsStack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ headerShown: false }}
    />
    <TabsStack.Screen
      name="Setting"
      component={SettingScreen}
      options={{ headerShown: false }}
    />
  </TabsStack.Navigator>
);

export default TabsNavigator;
