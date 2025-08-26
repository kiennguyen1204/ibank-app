import { View, Image } from 'react-native';
import TextCustom from '../Text';

import { styles } from './styles';

export type TransactionType = 'income' | 'expense';

export interface TransactionItemProps {
  id: string;
  icon: string;
  title: string;
  status: string;
  amount: number;
  color: string;
  type: TransactionType;
}

const TransactionItem = ({
  id,
  icon,
  title,
  status,
  amount,
  color,
  type,
}: TransactionItemProps) => {
  const amountColor = type === 'income' ? '#3F51B5' : '#FF3366';
  const amountSign = type === 'income' ? '+' : '-';

  return (
    <View style={styles.container}>
      <View
        style={[styles.iconContainer, { backgroundColor: color }]}
        testID="icon-container">
        <Image source={{ uri: icon }} style={styles.icon} />
      </View>
      <View style={styles.infoContainer}>
        <TextCustom size="base" fontFamily="semiBold" style={styles.title}>
          {title}
        </TextCustom>
        <TextCustom fontFamily="semiBold" size="xs" style={styles.status}>
          {status}
        </TextCustom>
      </View>
      <TextCustom size="base" style={[styles.amount, { color: amountColor }]}>
        {amountSign}${amount}
      </TextCustom>
    </View>
  );
};

export default TransactionItem;
