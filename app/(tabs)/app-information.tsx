import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Constants from 'expo-constants';
import * as Application from 'expo-application';
import * as Localization from 'expo-localization';
import { router } from 'expo-router';

// Components
import LayoutScreen from '@/components/LayoutScreen';
import TextCustom from '@/components/Text';
import { SubHeader } from '@/components';

// Themes
import { colors, fontFamilies } from '@/themes';

// Constants
import { ROUTES } from '@/constants';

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
      <View>
        <View style={styles.header}>
          <SubHeader
            title="App information"
            onBackPress={handleBack}
            style={styles.subHeader}
            titleColor={colors.dark}
          />
        </View>

        <View style={styles.panel}>
          <Row
            label="iBank - E-mobile Banking"
            value={appName}
            showValue={false}
            style={styles.appRow}
            labelStyle={styles.appLabel}
          />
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
  showValue = true,
  style,
  labelStyle,
  valueStyle,
}: {
  label: string;
  value: string | number;
  showValue?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  valueStyle?: StyleProp<TextStyle>;
}) => (
  <View style={[styles.item, showValue ? undefined : styles.centerItem, style]}>
    <TextCustom
      fontFamily="medium"
      size="base"
      style={[showValue ? undefined : styles.centerLabel, labelStyle]}>
      {label}
    </TextCustom>

    {showValue ? (
      <TextCustom
        fontFamily="semiBold"
        size="base"
        color={colors.primary}
        style={valueStyle}>
        {value}
      </TextCustom>
    ) : null}
  </View>
);

export default AppInformation;

const styles = StyleSheet.create({
  header: {
    paddingTop: 28,
  },

  subHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },

  panel: {
    backgroundColor: colors.light,
    marginHorizontal: 12,
    borderRadius: 16,
    padding: 8,
    marginTop: 18,
  },
  appRow: {
    borderBottomWidth: 0,
  },
  appLabel: {
    fontSize: 20,
    textAlign: 'center',
    fontFamily: fontFamilies.semiBold,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  item: {
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  centerItem: {
    justifyContent: 'center',
  },
  centerLabel: {
    textAlign: 'center',
    width: '100%',
  },
  divider: {
    height: 0,
  },
});
