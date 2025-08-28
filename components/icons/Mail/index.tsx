import { TCustomClass } from '@/interfaces';
import Svg, { Path } from 'react-native-svg';

const MailIcon = ({
  width = 24,
  height = 24,
  color = '#FFFFFF',
}: TCustomClass) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 20" fill="none">
      <Path
        d="M3 1C1.89543 1 1 1.89543 1 3V17C1 18.1046 1.89543 19 3 19H21C22.1046 19 23 18.1046 23 17V3C23 1.89543 22.1046 1 21 1H3ZM3.61401 3.55798L12 11L20.385 3.55898C20.577 3.78598 20.693 4.077 20.713 4.394L12.707 12.4C12.5195 12.5875 12.2652 12.6934 12 12.6934C11.7348 12.6934 11.4805 12.5875 11.293 12.4L3.287 4.394C3.307 4.077 3.423 3.78598 3.61401 3.55798Z"
        fill={color}
      />
    </Svg>
  );
};

export default MailIcon;
