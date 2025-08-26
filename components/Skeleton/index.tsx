import React, { memo, ReactNode, useEffect, useRef } from 'react';
import { Animated, ViewProps } from 'react-native';

// Styles
import { styles } from './styles';

interface SkeletonProps extends ViewProps {
  lines?: number;
  renderItem?: (index: number) => ReactNode;
}

const Skeleton = ({ style, lines, renderItem, ...rest }: SkeletonProps) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    pulseAnimation.start();

    return () => pulseAnimation.stop();
  }, []);

  if (lines) {
    const skeletonRenderItem = new Array(lines).fill('skeleton');
    return (
      <>
        {skeletonRenderItem.map((_, index) => (
          <React.Fragment key={index}>
            {renderItem ? (
              renderItem(index)
            ) : (
              <Animated.View
                style={[styles.animated, { opacity }, style]}
                {...rest}
              />
            )}
          </React.Fragment>
        ))}
      </>
    );
  }

  return (
    <Animated.View
      style={[
        styles.animated,
        {
          opacity,
        },
        style,
      ]}
      {...rest}
    />
  );
};

export default memo(Skeleton);
