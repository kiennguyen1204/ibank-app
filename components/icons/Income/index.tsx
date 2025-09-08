import Svg, { Path } from 'react-native-svg';
import { TCustomClass } from '@/interfaces';

interface IncomeIconProps extends TCustomClass {}

const IncomeIcon = ({
  width = 24,
  height = 24,
  color = '#fff',
}: IncomeIconProps) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2L7 12H11V22H13V12H17L12 2Z" fill={color} />
    <Path d="M12 6L9 12H15L12 6Z" fill={color} opacity="0.7" />
  </Svg>
);

export default IncomeIcon;
