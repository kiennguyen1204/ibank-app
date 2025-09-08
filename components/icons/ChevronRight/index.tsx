import { TCustomClass } from '@/interfaces';
import Svg, { Path } from 'react-native-svg';

const ChevronRightIcon = ({
  width,
  height,
  color = '#E0E0E0',
}: TCustomClass) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      clipPath="http://www.w3.org/2000/svg">
      <Path
        d="M4.66679 15.6093L3.72412 14.6666L10.3908 7.99996L3.72412 1.33329L4.66679 0.390625L11.8048 7.52863C12.0655 7.78929 12.0655 8.21062 11.8048 8.47129L4.66679 15.6093Z"
        fill={color}
      />
    </Svg>
  );
};

export default ChevronRightIcon;
