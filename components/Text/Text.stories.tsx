import { colors } from '@/themes';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import Text from '.';

const meta: Meta<typeof Text> = {
  title: 'components/Text',
  component: Text,
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'Default Text',
  },
};

export const Sizes: Story = {
  render: () => (
    <View>
      <Text size="xs">Extra Small Text (xs)</Text>
      <Text size="base">Base Text (base)</Text>
      <Text size="sm">Small Text (sm)</Text>
      <Text size="md">Medium Text (md)</Text>
      <Text size="lg">Large Text (lg)</Text>
      <Text size="xl">Extra Large Text (xl)</Text>
    </View>
  ),
};

export const FontFamilies: Story = {
  render: () => (
    <View>
      <Text fontFamily="regular">Regular Font Family</Text>
      <Text fontFamily="medium">Medium Font Family</Text>
      <Text fontFamily="bold">Bold Font Family</Text>
      <Text fontFamily="semiBold">Semi Bold Font Family</Text>
    </View>
  ),
};

export const Colors: Story = {
  render: () => (
    <View>
      <Text color={colors.dark}>Dark Text</Text>
      <Text color={colors.primary}>Primary Text</Text>
      <Text color={colors.error}>Error Text</Text>
      <Text color={colors.light}>Light Text</Text>
      <Text color="#ff6b6b">Custom Color Text</Text>
    </View>
  ),
};

export const Combined: Story = {
  args: {
    children: 'Large Bold Primary Text',
    size: 'lg',
    fontFamily: 'bold',
    color: colors.primary,
  },
};
