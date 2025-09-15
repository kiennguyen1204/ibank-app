import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import AppOverlay from './index';

const meta: Meta<typeof AppOverlay> = {
  title: 'components/AppOverlay',
  component: AppOverlay,
};

export default meta;
type Story = StoryObj<typeof AppOverlay>;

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

      <AppOverlay />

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
          The app overlay appears when the app goes to background. It prevents
          screen capture and shows a secure overlay.
        </Text>
      </View>
    </View>
  ),
};

export const WithContent: Story = {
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
          Secure Banking App
        </Text>
      </View>

      <AppOverlay />

      <View style={{ flex: 1, padding: 20 }}>
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 20,
            marginBottom: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
            Account Balance
          </Text>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#007AFF' }}>
            $2,450.67
          </Text>
          <Text style={{ fontSize: 14, color: '#666', marginTop: 5 }}>
            Available Balance
          </Text>
        </View>

        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>
            Recent Transactions
          </Text>
          <View style={{ gap: 10 }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 14 }}>Coffee Shop</Text>
              <Text style={{ fontSize: 14, color: '#FF3B30' }}>-$5.50</Text>
            </View>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 14 }}>Salary Deposit</Text>
              <Text style={{ fontSize: 14, color: '#34C759' }}>+1500.00</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  ),
};

export const BankingInterface: Story = {
  render: () => (
    <View style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <View
        style={{
          height: 70,
          backgroundColor: '#1a73e8',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 20,
        }}>
        <Text style={{ fontSize: 22, color: 'white', fontWeight: 'bold' }}>
          SecureBank
        </Text>
      </View>

      <AppOverlay />

      <View style={{ flex: 1, padding: 20 }}>
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 24,
            marginBottom: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 6,
          }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 8 }}>
            Welcome back, John!
          </Text>
          <Text style={{ fontSize: 16, color: '#666', marginBottom: 20 }}>
            Your account is secure and up to date
          </Text>

          <View
            style={{
              backgroundColor: '#f8f9fa',
              borderRadius: 12,
              padding: 16,
              marginBottom: 20,
            }}>
            <Text style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>
              Current Balance
            </Text>
            <Text
              style={{ fontSize: 28, fontWeight: 'bold', color: '#1a73e8' }}>
              $12,847.92
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#1a73e8',
                borderRadius: 8,
                padding: 12,
                alignItems: 'center',
              }}>
              <Text
                style={{ fontSize: 14, color: 'white', fontWeight: 'bold' }}>
                Transfer
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                backgroundColor: '#34a853',
                borderRadius: 8,
                padding: 12,
                alignItems: 'center',
              }}>
              <Text
                style={{ fontSize: 14, color: 'white', fontWeight: 'bold' }}>
                Pay Bills
              </Text>
            </View>
          </View>
        </View>

        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 6,
          }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>
            Quick Actions
          </Text>
          <View style={{ gap: 12 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
              }}>
              <Text style={{ fontSize: 16, flex: 1 }}>💳 View Cards</Text>
              <Text style={{ fontSize: 16, color: '#666' }}>›</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
              }}>
              <Text style={{ fontSize: 16, flex: 1 }}>
                📊 Account Statement
              </Text>
              <Text style={{ fontSize: 16, color: '#666' }}>›</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
              }}>
              <Text style={{ fontSize: 16, flex: 1 }}>
                🔐 Security Settings
              </Text>
              <Text style={{ fontSize: 16, color: '#666' }}>›</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  ),
};
