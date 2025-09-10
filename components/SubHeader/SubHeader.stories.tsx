import React from 'react';
import { View } from 'react-native';
import SubHeader from './index';

export default {
  title: 'components/SubHeader',
  component: SubHeader,
};

export const Default = () => (
  <View style={{ padding: 16 }}>
    <SubHeader title="Transactions" />
  </View>
);
