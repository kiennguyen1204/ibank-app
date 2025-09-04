import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';

// Stores
import { useAuthStore, useBootstrapsStore } from '@/stores';

// Constants
import { ROUTES } from '@/constants';

const Screen = () => {
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const loadAccessToken = useAuthStore(state => state.loadAccessToken);
  const isFirstLoad = useBootstrapsStore(state => state.isFirstLoad);

  useEffect(() => {
    const loadAuth = async () => {
      await loadAccessToken();
      setIsLoading(false);
    };

    loadAuth();
  }, [loadAccessToken]);

  if (isLoading) {
    return null;
  }

  if (isFirstLoad) {
    return <Redirect href={ROUTES.ONBOARDING} />;
  }

  return isAuthenticated ? (
    <Redirect href={ROUTES.HOME} />
  ) : (
    <Redirect href={ROUTES.LOGIN} />
  );
};

export default Screen;
