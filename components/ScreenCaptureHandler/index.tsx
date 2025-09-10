import { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';

interface ScreenCaptureHandlerProps extends ViewProps {
  children: React.ReactNode;
  logErrors?: boolean;
}

const ScreenCaptureHandler = ({
  children,
  logErrors = true,
  ...props
}: ScreenCaptureHandlerProps) => {
  useEffect(() => {
    let mounted = true;

    const preventCapture = async () => {
      if (!mounted) return;
      await ScreenCapture.preventScreenCaptureAsync();
    };

    preventCapture();

    return () => {
      mounted = false;
      ScreenCapture.allowScreenCaptureAsync();
    };
  }, [logErrors]);

  return <View {...props}>{children}</View>;
};

export default ScreenCaptureHandler;
