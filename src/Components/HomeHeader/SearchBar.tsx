/* eslint-disable react-native/no-inline-styles */
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import IonIcons from 'react-native-vector-icons/Ionicons';
import { Colors, Sizes } from '../../StylesComponent/Constant';
import { headerStyl } from '../../StylesComponent/HeadersStyle';
import RollingText from 'react-native-rolling-bar';
const placeHolderText: string[] = [
  'Search "Pizza"',
  'Search "Pizza Sharwama"',
  'Search "Burger"',
  'Search "Cakes"',
];
console.log('placeHolderText', placeHolderText);
const SearchBar = () => {
  return (
    <View>
      <SafeAreaView />
      <View style={[headerStyl.flexRowBetween, { padding: 10 }]}>
        <TouchableOpacity
          style={headerStyl.searchBarContainer}
          activeOpacity={0.75}
        >
          <IonIcons name="search" color={Colors.red} size={Sizes.xlg} />
          <RollingText
            defaultStyle={false}
            interval={3000}
            customStyle={headerStyl.rollingTextContainer}
          >
            {placeHolderText?.map((txt: string, id: number) => (
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: 'bold',
                }}
                key={id}
              >
                {txt}
              </Text>
            ))}
          </RollingText>
          <IonIcons name="mic" size={Sizes.xlg} color={Colors.red} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({});
