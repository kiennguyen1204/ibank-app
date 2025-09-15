import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import { colors } from '@/themes';
import Spinner from './index';

const meta: Meta<typeof Spinner> = {
  title: 'components/Spinner',
  component: Spinner,
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Colors: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 16, alignItems: 'center' }}>
      <View style={{ alignItems: 'center' }}>
        <Spinner color={colors.primary} />
        <View style={{ marginTop: 8 }}>
          <Spinner color={colors.secondary} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Spinner color={colors.error} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Spinner color={colors.dark} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Spinner color={colors.icon} />
        </View>
      </View>
    </View>
  ),
};

export const SizeAndColorCombinations: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 16, alignItems: 'center' }}>
      <View style={{ alignItems: 'center' }}>
        <Spinner size="small" color={colors.primary} />
        <View style={{ marginTop: 8 }}>
          <Spinner size="large" color={colors.primary} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Spinner size="small" color={colors.secondary} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Spinner size="large" color={colors.secondary} />
        </View>
      </View>
    </View>
  ),
};

export const InContext: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 16 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          backgroundColor: colors.primary,
          borderRadius: 8,
        }}>
        <Spinner color={colors.light} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          backgroundColor: colors.light,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: colors.border.input,
        }}>
        <Spinner color={colors.primary} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          backgroundColor: colors.error,
          borderRadius: 8,
        }}>
        <Spinner color={colors.light} />
      </View>
    </View>
  ),
};

export const LoadingStates: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 16 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 16,
          backgroundColor: colors.light,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: colors.border.input,
        }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, color: colors.dark, marginBottom: 4 }}>
            Loading data...
          </Text>
          <Text style={{ fontSize: 14, color: colors.text.primary }}>
            Please wait while we fetch your information
          </Text>
        </View>
        <Spinner size="small" color={colors.primary} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          backgroundColor: colors.primary,
          borderRadius: 8,
        }}>
        <Spinner color={colors.light} />
        <View style={{ marginLeft: 12 }}>
          <Text
            style={{ fontSize: 16, color: colors.light, fontWeight: 'bold' }}>
            Processing...
          </Text>
        </View>
      </View>
    </View>
  ),
};
