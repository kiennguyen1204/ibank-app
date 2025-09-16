import Constants from 'expo-constants';
import * as Application from 'expo-application';
import * as Localization from 'expo-localization';
import { router } from 'expo-router';
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

// Components
import { LayoutScreen, TextCustom, SubHeader } from '@/components';

// Themes
import { colors, fontFamilies } from '@/themes';

// Constants
import { ROUTES } from '@/constants';

// Utils
import { isIOS } from '@/utils';

const AppInformation = () => {
  const handleBack = () => {
    router.push(ROUTES.SETTING);
  };

  // Get app name and version using expo-application and expo-constants
  const appName =
    Application.applicationName ||
    Constants.expoConfig?.name ||
    Constants.name ||
    'iBank - E-mobile Banking';

  const appVersion =
    Application.nativeApplicationVersion ||
    Constants.expoConfig?.version ||
    Constants.nativeAppVersion ||
    '1.0.0';

  const buildDate =
    Constants.expoConfig?.extra?.buildDate || Constants.revisionId || 'Unknown';

  const buildDateDisplay = (() => {
    if (!buildDate || buildDate === 'Unknown') return 'Unknown';
    const parsed = Date.parse(buildDate);
    if (!isNaN(parsed)) {
      const d = new Date(parsed);
      return d.toLocaleString(undefined, { month: 'short', year: 'numeric' });
    }
    return String(buildDate);
  })();

  const language = Localization.getLocales()[0]?.languageCode || 'en';

  return (
    <LayoutScreen
      accessibilityLabel="App information screen"
      scrollable={false}>
      <View style={styles.container}>
        <View style={styles.header}>
          <SubHeader
            title="App information"
            onBackPress={handleBack}
            titleColor={colors.dark}
          />
        </View>

        <View style={styles.panel}>
          <TextCustom style={styles.appLabel}>
            iBank - E-mobile Banking
          </TextCustom>
          <View style={styles.divider} />
          <Row label="Date of manufacture" value={buildDateDisplay} />
          <View style={styles.divider} />
          <Row label="Version" value={String(appVersion)} />
          <View style={styles.divider} />
          <Row label="Language" value={language} style={styles.lastRow} />
        </View>
      </View>
    </LayoutScreen>
  );
};

const Row = ({
  label,
  value,
  style,
}: {
  label: string;
  value: string | number;
  style?: StyleProp<ViewStyle>;
}) => (
  <View style={[styles.item, style]}>
    <TextCustom fontFamily="medium" size="base">
      {label}
    </TextCustom>

    <TextCustom fontFamily="semiBold" size="base" color={colors.primary}>
      {value}
    </TextCustom>
  </View>
);

export default AppInformation;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
  },

  header: {
    paddingTop: isIOS() ? 0 : 35,
  },

  panel: {
    backgroundColor: colors.light,
    borderRadius: 16,
    marginTop: 18,
  },

  appRow: {
    borderBottomWidth: 0,
  },

  appLabel: {
    fontSize: 20,
    marginVertical: 20,
    textAlign: 'center',
    fontFamily: fontFamilies.semiBold,
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  item: {
    paddingVertical: 18,
    borderBottomColor: colors.divider,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  centerItem: {
    justifyContent: 'center',
  },

  divider: {
    height: 0,
  },
});
