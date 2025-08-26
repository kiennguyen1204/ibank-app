import type { Meta, StoryObj } from '@storybook/react';
import Biometric from './index';

const meta: Meta<typeof Biometric> = {
  title: 'components/Biometric',
  component: Biometric,
};
export default meta;
type Story = StoryObj<typeof Biometric>;

export const Default: Story = {
  args: {},
};

export const Fingerprint: Story = {
  args: {
    mode: 'fingerprint',
    size: 64,
    disabled: false,
  },
};

export const FaceId: Story = {
  args: {
    mode: 'face',
    size: 64,
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    mode: 'fingerprint',
    size: 64,
    disabled: true,
  },
};

export const CustomSize: Story = {
  args: {
    mode: 'face',
    size: 100,
  },
};

export const WithCustomStyle: Story = {
  args: {
    style: { backgroundColor: '#f0f0f0', padding: 16, borderRadius: 12 },
  },
};
