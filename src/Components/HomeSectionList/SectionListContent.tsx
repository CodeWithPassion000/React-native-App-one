import { SectionList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import FrequentFoodSectionList from './FrequentFoodSectiontsx';
import ResturantSection from './ResturantSection';

const sectionListData = [
  {
    title: 'Frequent Food',
    data: [{}],
    renderItem: () => <FrequentFoodSectionList />,
  },
  { title: 'Resturant', data: [{}], renderItem: () => <ResturantSection /> },
];

const SectionListContent = () => {
  return (
    <>
      <SectionList
        sections={sectionListData}
        keyExtractor={(item, idx) => idx.toString()}
      />
    </>
  );
};

export default SectionListContent;
