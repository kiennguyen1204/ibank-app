import { View } from 'react-native';
import { memo, useMemo } from 'react';

// Components
import TextCustom from '../Text';
import { IncomeIcon, ExpenseIcon } from '../icons';

// Styles
import { styles } from './styles';

// Themes
import { colors } from '@/themes';

export type TransactionType = 'income' | 'expense';

export interface TransactionItemProps {
  id: string;
  title?: string;
  type?: string;
  status?: string;
  amount: number;
  note?: string;
  date?: string;
  icon?: string;
  color?: string;
}

const TransactionItem = ({
  id,
  title,
  type,
  status,
  amount,
  note,
  date,
  icon,
  color,
}: TransactionItemProps) => {
  const isIncome = amount > 0;

  const amountColor = isIncome ? colors.primary : colors.notificationNumber;
  const iconColor = colors.light;
  const iconBackgroundColor = isIncome
    ? colors.primary
    : colors.notificationNumber;

  const formattedAmount = Math.abs(amount);
  const amountSign = isIncome ? '+' : '-';

  const capitalizeFirstLetter = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const displayTitle = useMemo(() => {
    if (isIncome) {
      if (type && note) {
        return `${capitalizeFirstLetter(type)}: ${note}`;
      } else if (type) {
        return capitalizeFirstLetter(type);
      } else if (note) {
        return note;
      } else {
        return 'Income Received';
      }
    }
    if (type && note) {
      return `${capitalizeFirstLetter(type)}: ${note}`;
    } else if (type) {
      return capitalizeFirstLetter(type);
    }
    return 'Transfer';
  }, [isIncome, type, note]);

  return (
    <View style={styles.container}>
      <View
        style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}
        testID="icon-container">
        {isIncome ? (
          <IncomeIcon width={20} height={20} color={iconColor} />
        ) : (
          <ExpenseIcon width={20} height={20} color={iconColor} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <TextCustom size="base" fontFamily="semiBold" style={styles.title}>
          {displayTitle}
        </TextCustom>
        {status && (
          <TextCustom fontFamily="semiBold" size="xs" style={styles.status}>
            {status}
          </TextCustom>
        )}
      </View>
      <TextCustom size="base" style={[styles.amount, { color: amountColor }]}>
        {amountSign}${formattedAmount.toLocaleString()}
      </TextCustom>
    </View>
  );
};

export default memo(TransactionItem);
