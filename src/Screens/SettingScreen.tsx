import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { TabsStackScreenProps } from '../Navigation/TabNavigation';

const SettingScreen = ({
  navigation,
  route,
}: TabsStackScreenProps<'Setting'>) => {
  return (
    <View>
      <Text>SettingScreen</Text>
    </View>
  );
};

export default SettingScreen;

const styles = StyleSheet.create({});
