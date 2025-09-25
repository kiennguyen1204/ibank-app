import { memo } from 'react';
import { Image as ExpoImage, ImageProps } from 'expo-image';

// Constants
import { BLUR_IMAGE } from '@/constants';

type Props = Partial<ImageProps> & {
  blurhash?: string;
};

const ImageComponent = ({
  source,
  blurhash = BLUR_IMAGE,
  style,
  ...props
}: Props) => (
  <ExpoImage
    source={source}
    placeholder={{ blurhash }}
    style={style}
    cachePolicy="disk"
    contentFit="cover"
    transition={200}
    {...props}
  />
);

ImageComponent.displayName = 'Image';

export default memo(ImageComponent);
