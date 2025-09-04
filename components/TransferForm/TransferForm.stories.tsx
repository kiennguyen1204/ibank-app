import { View } from 'react-native';
import TransferForm from './index';

export default {
  title: 'Components/TransferForm',
  component: TransferForm,
};

export const Default = () => (
  <View style={{ padding: 16 }}>
    <TransferForm onSubmit={data => console.log('submit', data)} />
  </View>
);

export const Loading = () => (
  <View style={{ padding: 16 }}>
    <TransferForm onSubmit={data => console.log('submit', data)} isLoading />
  </View>
);
