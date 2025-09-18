import Svg, { Text } from 'react-native-svg';
import VirtualCardBackgroundIcon from '../icons/VirtualCardBackgroundIcon';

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
    <Svg
      width={cardWidth}
      height={cardHeight}
      viewBox="0 0 375 281"
      fill="none">
      <VirtualCardBackgroundIcon width={cardWidth} height={cardHeight} />
      {/* Dynamic texts based on props */}
      <Text
        x="50"
        y="73"
        fill="white"
        fontSize="24"
        fontFamily="Poppins-Bold"
        fontWeight="bold">
        {name}
      </Text>
      <Text
        x="44"
        y="139"
        fill="white"
        fontSize="16"
        fontFamily="Poppins-Medium">
        {cardType}
      </Text>
      <Text
        x="45"
        y="166"
        fill="white"
        fontSize="16"
        fontFamily="Poppins-Medium">
        {formattedCardNumber}
      </Text>
      <Text
        x="45"
        y="197"
        fill="white"
        fontSize="20"
        fontFamily="Poppins-SemiBold">
        $
        {balance.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </Text>
    </Svg>
  );
};

export default VirtualCard;
