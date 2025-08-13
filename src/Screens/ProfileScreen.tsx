import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { TabsStackScreenProps } from '../Navigation/TabNavigation';

const ProfileScreen = ({
  navigation,
  route,
}: TabsStackScreenProps<'Profile'>) => {
  return (
    <View>
      <Text>ProfileScreen</Text>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({});
