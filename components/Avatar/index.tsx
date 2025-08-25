import { memo } from 'react';

// Constants
import { IMAGES } from '@/constants';

// Components
import Image from '../Image';

// Styles
import { styles } from './styles';

type AvatarProps = {
  avatarUrl?: string;
  size?: number;
};

const Avatar = ({ avatarUrl = '', size = 50 }: AvatarProps) => (
  <Image
    testID="avatar-image"
    source={avatarUrl ? { uri: avatarUrl } : IMAGES.DEFAULT_AVATAR}
    style={[styles.avatar, { width: size, height: size }]}
  />
);

export default memo(Avatar);
