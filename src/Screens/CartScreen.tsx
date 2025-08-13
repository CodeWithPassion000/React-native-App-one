import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { TabsStackScreenProps } from '../Navigation/TabNavigation';

const CartScreen = ({ navigation, route }: TabsStackScreenProps<'Cart'>) => {
  return (
    <View>
      <Text>CartScreen</Text>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({});
