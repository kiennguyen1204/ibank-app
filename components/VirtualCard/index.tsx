import { memo } from 'react';
import VirtualCardIcon from '../icons/VirtualCardIcon';

// Interfaces
import { ICard } from '@/interfaces';

// Utils
import { formatCardNumber } from '@/utils';

// Constants
import { SCREEN_WIDTH } from '@/constants/dimensions';

export interface VirtualCardProps {
  data?: Omit<ICard, 'userId'> | ICard;
}

const VirtualCard = ({ data }: VirtualCardProps) => {
  const { name = '', cardType = '', cardNumber = '', balance = 0 } = data || {};

  const formattedCardNumber = formatCardNumber(cardNumber);

  const cardWidth = SCREEN_WIDTH * 0.9;
  const cardHeight = cardWidth / (375 / 281);

  return (
    <VirtualCardIcon
      width={cardWidth}
      height={cardHeight}
      name={name}
      cardType={cardType}
      cardNumber={formattedCardNumber}
      balance={balance}
    />
  );
};

export default memo(VirtualCard);
