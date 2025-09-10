import { View } from 'react-native';

import ConfirmForm from './index';

export default {
  title: 'components/ConfirmForm',
  component: ConfirmForm,
};

export const Default = () => (
  <View style={{ padding: 16 }}>
    <ConfirmForm
      onConfirm={data => console.log('onConfirm', data)}
      error={null}
      cardNumber={''}
      amount={''}
      content={''}
      name={''}
      from={''}
      transactionFee={0}
      onSentOTP={function (): void {
        throw new Error('Function not implemented.');
      }}
    />
  </View>
);

export const Loading = () => (
  <View style={{ padding: 16 }}>
    <ConfirmForm
      onConfirm={() => {}}
      isLoading
      error={null}
      cardNumber={''}
      amount={''}
      content={''}
      name={''}
      from={''}
      transactionFee={0}
      onSentOTP={function (): void {
        throw new Error('Function not implemented.');
      }}
    />
  </View>
);
