import { View } from 'react-native';
import TransferForm from './index';

export default {
  title: 'components/TransferForm',
  component: TransferForm,
};

export const Default = () => (
  <View style={{ padding: 16 }}>
    <TransferForm onSubmit={data => console.log('submit', data)} balance={0} />
  </View>
);

export const Loading = () => (
  <View style={{ padding: 16 }}>
    <TransferForm
      onSubmit={data => console.log('submit', data)}
      isLoading
      balance={0}
    />
  </View>
);
