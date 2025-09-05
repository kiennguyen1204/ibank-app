import { View } from 'react-native';

import ConfirmForm from './index';

export default {
  title: 'ConfirmForm',
  component: ConfirmForm,
};

export const Default = () => (
  <View style={{ padding: 16 }}>
    <ConfirmForm onConfirm={data => console.log('onConfirm', data)} />
  </View>
);

export const Loading = () => (
  <View style={{ padding: 16 }}>
    <ConfirmForm onConfirm={() => {}} isLoading />
  </View>
);
