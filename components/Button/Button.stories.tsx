import type { Meta, StoryObj } from '@storybook/react';
import { View, Alert } from 'react-native';
import { colors } from '@/themes';
import Button from './index';

const meta: Meta<typeof Button> = {
  title: 'components/Button',
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    title: 'Default Button',
  },
};

export const Variants: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Button title="Primary Button" variant="primary" />
      <Button title="Secondary Button" variant="secondary" />
      <Button title="Text Button" variant="text" />
      <Button title="Link Button" variant="link" />
    </View>
  ),
};

export const Sizes: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Button title="Extra Small (xs)" variant="primary" size="xs" />
      <Button title="Base Size" variant="primary" size="base" />
      <Button title="Medium (md)" variant="primary" size="md" />
      <Button title="Extra Large (xl)" variant="primary" size="xl" />
    </View>
  ),
};

export const States: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Button title="Normal State" variant="primary" />
      <Button title="Disabled State" variant="primary" disabled />
      <Button title="Loading State" variant="primary" isLoading />
    </View>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Button
        title="Button with Left Icon"
        variant="primary"
        leftIcon={
          <View
            style={{
              width: 16,
              height: 16,
              backgroundColor: colors.light,
              borderRadius: 2,
            }}
          />
        }
      />
      <Button
        title="Secondary with Icon"
        variant="secondary"
        leftIcon={
          <View
            style={{
              width: 16,
              height: 16,
              backgroundColor: colors.primary,
              borderRadius: 2,
            }}
          />
        }
      />
    </View>
  ),
};

export const Interactive: Story = {
  args: {
    title: 'Press Me!',
    variant: 'primary',
    onPress: () =>
      Alert.alert('Button Pressed', 'You successfully pressed the button!'),
  },
};

export const CustomStyling: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Button
        title="Custom Text Style"
        variant="primary"
        textStyle={{ fontSize: 18, fontWeight: 'bold' }}
      />
      <Button
        title="Custom Button Style"
        variant="secondary"
        style={{
          borderWidth: 2,
          borderColor: colors.primary,
          borderRadius: 24,
        }}
      />
    </View>
  ),
};

export const AllVariantsAllSizes: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 16 }}>
      {(['primary', 'secondary', 'text', 'link'] as const).map(variant => (
        <View key={variant} style={{ gap: 8 }}>
          <View style={{ marginBottom: 8 }}>
            <Button
              title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} - xs`}
              variant={variant}
              size="xs"
            />
          </View>
          <View style={{ marginBottom: 8 }}>
            <Button
              title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} - base`}
              variant={variant}
              size="base"
            />
          </View>
          <View style={{ marginBottom: 8 }}>
            <Button
              title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} - md`}
              variant={variant}
              size="md"
            />
          </View>
          <View style={{ marginBottom: 8 }}>
            <Button
              title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} - xl`}
              variant={variant}
              size="xl"
            />
          </View>
        </View>
      ))}
    </View>
  ),
};

export const LongText: Story = {
  args: {
    title: 'This is a very long button text that might wrap to multiple lines',
    variant: 'primary',
    size: 'base',
  },
};
