import { ROUTES } from '@/constants';
import { Redirect } from 'expo-router';

const Screen = () => {
  return <Redirect href={ROUTES.ONBOARDING} />;
};

export default Screen;
