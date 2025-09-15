import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import NetworkStatusBanner from './index';

const meta: Meta<typeof NetworkStatusBanner> = {
  title: 'components/NetworkStatusBanner',
  component: NetworkStatusBanner,
};

export default meta;
type Story = StoryObj<typeof NetworkStatusBanner>;

export const Default: Story = {
  args: {},
};

export const InContext: Story = {
  render: () => (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <View
        style={{
          height: 60,
          backgroundColor: '#007AFF',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={{ fontSize: 18, color: 'white', fontWeight: 'bold' }}>
          App Header
        </Text>
      </View>

      <NetworkStatusBanner />

      <View
        style={{
          flex: 1,
          padding: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={{ fontSize: 16, marginBottom: 20 }}>
          Main Content Area
        </Text>
        <Text style={{ fontSize: 14, color: '#666', textAlign: 'center' }}>
          The network status banner will appear at the top when there's no
          internet connection. It uses absolute positioning and appears over
          other content.
        </Text>
      </View>
    </View>
  ),
};

export const WithDifferentBackgrounds: Story = {
  render: () => (
    <View style={{ flex: 1 }}>
      <View
        style={{
          height: 60,
          backgroundColor: '#34C759',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={{ fontSize: 18, color: 'white', fontWeight: 'bold' }}>
          Green Header
        </Text>
      </View>

      <NetworkStatusBanner />

      <View
        style={{
          flex: 1,
          padding: 20,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={{ fontSize: 16, marginBottom: 20 }}>
          Content with Green Header
        </Text>
        <Text style={{ fontSize: 14, color: '#666', textAlign: 'center' }}>
          The banner appears with high z-index to overlay other content
        </Text>
      </View>
    </View>
  ),
};

export const FullScreenLayout: Story = {
  render: () => (
    <View style={{ flex: 1, backgroundColor: '#f0f0f0' }}>
      <View
        style={{
          height: 80,
          backgroundColor: '#FF9500',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 20,
        }}>
        <Text style={{ fontSize: 20, color: 'white', fontWeight: 'bold' }}>
          Full Screen App
        </Text>
      </View>

      <NetworkStatusBanner />

      <View style={{ flex: 1, padding: 20 }}>
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 20,
            marginBottom: 20,
          }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
            Main Content Card
          </Text>
          <Text style={{ fontSize: 14, color: '#666', lineHeight: 20 }}>
            This is a sample content area. The network status banner will appear
            at the top of the screen when there's no internet connection,
            overlaying all other content with a high z-index value.
          </Text>
        </View>

        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 20,
          }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
            Another Content Card
          </Text>
          <Text style={{ fontSize: 14, color: '#666', lineHeight: 20 }}>
            More content here. The banner is positioned absolutely and will
            appear 50px from the top of the screen.
          </Text>
        </View>
      </View>
    </View>
  ),
};
