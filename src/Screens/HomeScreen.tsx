import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { TabsStackScreenProps } from '../Navigation/TabNavigation';
import { headerStyl } from '../StylesComponent/HeadersStyle';
import LocationHeader from '../Components/HomeHeader/LocationHeader';
import HeaderComponent from '../Components/HomeHeader/HeaderComponent';
const HomeScreen = ({ navigation, route }: TabsStackScreenProps<'Home'>) => {
  return (
    <View style={headerStyl.homeContainer}>
      <View>
        <View style={headerStyl.homeHeader}>
          <HeaderComponent />
        </View>
      </View>
      <View></View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
