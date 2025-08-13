import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import FoodCard from './FoodCard';

const FrequentFood = () => {
  const rendeFoodItem = () => <FoodCard />;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <FlatList data={category} renderItem={rendeFoodItem} />
    </ScrollView>
  );
};

export default FrequentFood;

const styles = StyleSheet.create({});
