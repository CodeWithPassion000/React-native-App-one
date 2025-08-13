import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LocationHeader from './LocationHeader';
import SearchBar from './SearchBar';

const HeaderComponent = () => {
  return (
    <View>
      <LocationHeader />
      <SearchBar />
    </View>
  );
};

export default HeaderComponent;

const styles = StyleSheet.create({});
