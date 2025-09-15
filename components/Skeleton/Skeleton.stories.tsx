import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { colors } from '@/themes';
import Skeleton from './index';

const meta: Meta<typeof Skeleton> = {
  title: 'components/Skeleton',
  component: Skeleton,
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: {},
};

export const CustomHeight: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Skeleton style={{ height: 20 }} />
      <Skeleton style={{ height: 40 }} />
      <Skeleton style={{ height: 60 }} />
      <Skeleton style={{ height: 80 }} />
      <Skeleton style={{ height: 100 }} />
    </View>
  ),
};

export const CustomWidth: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Skeleton style={{ width: 100, height: 20 }} />
      <Skeleton style={{ width: 200, height: 20 }} />
      <Skeleton style={{ width: 300, height: 20 }} />
      <Skeleton style={{ width: '50%', height: 20 }} />
      <Skeleton style={{ width: '100%', height: 20 }} />
    </View>
  ),
};

export const DifferentShapes: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Skeleton style={{ height: 60, borderRadius: 30 }} />
      <Skeleton style={{ height: 60, borderRadius: 4 }} />
      <Skeleton style={{ height: 60, borderRadius: 0 }} />
      <Skeleton style={{ width: 60, height: 60, borderRadius: 30 }} />
      <Skeleton style={{ width: 100, height: 100, borderRadius: 8 }} />
    </View>
  ),
};

export const MultipleLines: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <View style={{ gap: 8 }}>
        <Skeleton lines={1} style={{ height: 20 }} />
      </View>
      <View style={{ gap: 8 }}>
        <Skeleton lines={2} style={{ height: 16 }} />
      </View>
      <View style={{ gap: 8 }}>
        <Skeleton lines={3} style={{ height: 14 }} />
      </View>
      <View style={{ gap: 8 }}>
        <Skeleton lines={4} style={{ height: 12 }} />
      </View>
    </View>
  ),
};

export const CustomRenderItem: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Skeleton
        lines={3}
        renderItem={index => {
          const getHeight = () => {
            if (index === 0) return 24;
            if (index === 1) return 16;
            return 12;
          };

          const getWidth = () => {
            if (index === 0) return '80%';
            if (index === 1) return '60%';
            return '40%';
          };

          return (
            <Skeleton
              key={`skeleton-${index}`}
              style={{
                height: getHeight(),
                width: getWidth(),
              }}
            />
          );
        }}
      />
    </View>
  ),
};

export const CardSkeleton: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <View
        style={{
          padding: 16,
          backgroundColor: colors.light,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.border.input,
        }}>
        <Skeleton style={{ height: 24, width: '70%', marginBottom: 12 }} />
        <Skeleton style={{ height: 16, width: '90%', marginBottom: 8 }} />
        <Skeleton style={{ height: 16, width: '50%', marginBottom: 16 }} />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Skeleton style={{ height: 32, width: 80, borderRadius: 16 }} />
          <Skeleton style={{ height: 32, width: 80, borderRadius: 16 }} />
        </View>
      </View>
    </View>
  ),
};

export const ListSkeleton: Story = {
  render: () => (
    <View style={{ gap: 12, padding: 16 }}>
      {Array.from({ length: 5 }).map((_, itemIndex) => (
        <View
          key={`list-item-${itemIndex + 1}`}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 12,
            backgroundColor: colors.light,
            borderRadius: 8,
            gap: 12,
          }}>
          <Skeleton style={{ width: 40, height: 40, borderRadius: 20 }} />
          <View style={{ flex: 1, gap: 4 }}>
            <Skeleton style={{ height: 16, width: '60%' }} />
            <Skeleton style={{ height: 12, width: '40%' }} />
          </View>
          <Skeleton style={{ width: 60, height: 24, borderRadius: 12 }} />
        </View>
      ))}
    </View>
  ),
};

export const ProfileSkeleton: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16, alignItems: 'center' }}>
      <Skeleton style={{ width: 80, height: 80, borderRadius: 40 }} />
      <Skeleton style={{ height: 24, width: 150, marginBottom: 8 }} />
      <Skeleton style={{ height: 16, width: 100, marginBottom: 16 }} />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Skeleton style={{ height: 32, width: 80, borderRadius: 16 }} />
        <Skeleton style={{ height: 32, width: 80, borderRadius: 16 }} />
      </View>
    </View>
  ),
};

export const TextSkeleton: Story = {
  render: () => (
    <View style={{ gap: 8, padding: 16 }}>
      <Skeleton style={{ height: 28, width: '85%' }} />
      <Skeleton style={{ height: 20, width: '70%' }} />
      <Skeleton style={{ height: 20, width: '90%' }} />
      <Skeleton style={{ height: 16, width: '60%' }} />
      <Skeleton style={{ height: 16, width: '75%' }} />
    </View>
  ),
};

export const TableSkeleton: Story = {
  render: () => (
    <View style={{ padding: 16 }}>
      <View
        style={{
          backgroundColor: colors.light,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: colors.border.input,
        }}>
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            padding: 12,
            borderBottomWidth: 1,
            borderBottomColor: colors.border.input,
            gap: 12,
          }}>
          <Skeleton style={{ height: 16, width: 80 }} />
          <Skeleton style={{ height: 16, width: 120 }} />
          <Skeleton style={{ height: 16, width: 100 }} />
          <Skeleton style={{ height: 16, width: 80 }} />
        </View>
        {/* Rows */}
        {Array.from({ length: 3 }).map((_, rowIndex) => (
          <View
            key={`row-${rowIndex + 1}`}
            style={{
              flexDirection: 'row',
              padding: 12,
              gap: 12,
              borderBottomWidth: rowIndex < 2 ? 1 : 0,
              borderBottomColor: colors.border.input,
            }}>
            <Skeleton style={{ height: 14, width: 80 }} />
            <Skeleton style={{ height: 14, width: 120 }} />
            <Skeleton style={{ height: 14, width: 100 }} />
            <Skeleton style={{ height: 14, width: 80 }} />
          </View>
        ))}
      </View>
    </View>
  ),
};

export const CustomBackground: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <View
        style={{
          padding: 16,
          backgroundColor: colors.primary,
          borderRadius: 8,
        }}>
        <Skeleton
          style={{
            height: 20,
            backgroundColor: colors.light,
            opacity: 0.3,
          }}
        />
      </View>
      <View
        style={{
          padding: 16,
          backgroundColor: colors.secondary,
          borderRadius: 8,
        }}>
        <Skeleton
          style={{
            height: 20,
            backgroundColor: colors.dark,
            opacity: 0.2,
          }}
        />
      </View>
    </View>
  ),
};
