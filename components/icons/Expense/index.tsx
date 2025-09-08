import Svg, { Path } from 'react-native-svg';
import { TCustomClass } from '@/interfaces';

interface ExpenseIconProps extends TCustomClass {}

const ExpenseIcon = ({
  width = 24,
  height = 24,
  color = '#fff',
}: ExpenseIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path d="M12 22L17 12H13V2H11V12H7L12 22Z" fill={color} />
    <Path d="M12 18L15 12H9L12 18Z" fill={color} opacity="0.7" />
  </Svg>
);

export default ExpenseIcon;
