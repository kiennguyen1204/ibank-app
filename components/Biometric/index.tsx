import { StyleProp, View, ViewStyle } from 'react-native';

// Components
import FingerprintIcon from '../icons/FingerprintIcon';
import FaceIdIcon from '../icons/FaceIdIcon';

export type Mode = 'fingerprint' | 'face';

type Props = {
  mode?: Mode;
  defaultMode?: Mode;
  disabled?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

const Biometric = ({
  mode,
  defaultMode = 'fingerprint',
  disabled = false,
  size = 64,
  style,
}: Props) => {
  const currentMode = mode ?? defaultMode;

  return (
    <View style={style} testID="biometric-view">
      {currentMode === 'fingerprint' ? (
        <FingerprintIcon size={size} disabled={disabled} />
      ) : (
        <FaceIdIcon size={size} disabled={disabled} />
      )}
    </View>
  );
};

export default Biometric;
