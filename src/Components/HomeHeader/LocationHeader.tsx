import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { headerStyl } from '../../StylesComponent/HeadersStyle';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import IonIcons from 'react-native-vector-icons/Ionicons';
import { Colors, Sizes } from '../../StylesComponent/Constant';
const LocationHeader = () => {
  return (
    <View>
      <SafeAreaView />
      <View style={headerStyl.locationContainer}>
        <View style={headerStyl.locationContainer}>
          <FontAwesome
            name="location-dot"
            size={Sizes.xxl}
            color={Colors.red}
          />
          <View>
            <TouchableOpacity style={headerStyl.userNameContainer}>
              <Text style={headerStyl.userName}>Shiva Kumar S M</Text>
              <FontAwesome
                name="chevron-down"
                color={Colors.black}
                size={Sizes.s}
              />
            </TouchableOpacity>
            <Text style={headerStyl.userLocationText}>South Indian</Text>
          </View>
        </View>
        <View style={headerStyl.menuBarContainer}>
          <TouchableOpacity style={headerStyl.userNameContainer}>
            <IonIcons name="menu" color={Colors.black} size={Sizes.xxl} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LocationHeader;

const styles = StyleSheet.create({});
