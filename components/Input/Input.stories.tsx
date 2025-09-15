import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { colors } from '@/themes';
import Input from './index';

const meta: Meta<typeof Input> = {
  title: 'components/Input',
  component: Input,
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text here...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    error: 'Please enter a valid email address',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'This input is disabled',
    isDisable: true,
  },
};

export const WithLeftIcon: Story = {
  render: () => (
    <View style={{ padding: 16 }}>
      <Input
        label="Search"
        placeholder="Search for something..."
        leftIcon={
          <View
            style={{
              width: 20,
              height: 20,
              backgroundColor: colors.primary,
              borderRadius: 10,
            }}
          />
        }
        leftIconAccessibilityLabel="Search icon"
      />
    </View>
  ),
};

export const WithRightIcon: Story = {
  render: () => (
    <View style={{ padding: 16 }}>
      <Input
        label="Password"
        placeholder="Enter your password"
        secureTextEntry
        rightIcon={
          <View
            style={{
              width: 20,
              height: 20,
              backgroundColor: colors.primary,
              borderRadius: 10,
            }}
          />
        }
        rightIconAccessibilityLabel="Show/hide password"
        onPressIcon={() =>
          Alert.alert('Icon pressed', 'Password visibility toggled!')
        }
      />
    </View>
  ),
};

export const WithBothIcons: Story = {
  render: () => (
    <View style={{ padding: 16 }}>
      <Input
        label="Phone Number"
        placeholder="+1 (555) 123-4567"
        leftIcon={
          <View
            style={{
              width: 20,
              height: 20,
              backgroundColor: colors.primary,
              borderRadius: 10,
            }}
          />
        }
        rightIcon={
          <View
            style={{
              width: 20,
              height: 20,
              backgroundColor: colors.error,
              borderRadius: 10,
            }}
          />
        }
        leftIconAccessibilityLabel="Country code"
        rightIconAccessibilityLabel="Clear input"
        onPressIcon={() => Alert.alert('Icon pressed', 'Input cleared!')}
      />
    </View>
  ),
};

export const DifferentInputTypes: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Input
        label="Email"
        placeholder="user@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Input
        label="Phone Number"
        placeholder="+1 (555) 123-4567"
        keyboardType="phone-pad"
      />
      <Input label="Password" placeholder="Enter password" secureTextEntry />
      <Input
        label="Number Input"
        placeholder="Enter a number"
        keyboardType="numeric"
      />
    </View>
  ),
};

export const CustomStyling: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Input
        label="Custom Container Style"
        placeholder="Custom styled input"
        containerStyle={{
          borderWidth: 2,
          borderColor: colors.primary,
          borderRadius: 24,
          backgroundColor: colors.light,
        }}
      />
      <Input
        label="Custom Input Style"
        placeholder="Custom text style"
        inputStyle={{
          fontSize: 18,
          fontWeight: 'bold',
          color: colors.primary,
        }}
      />
      <Input
        label="Custom Label Style"
        placeholder="Custom label"
        labelStyle={{
          fontSize: 16,
          color: colors.primary,
          fontWeight: 'bold',
        }}
      />
    </View>
  ),
};

export const FormExample: Story = {
  render: () => {
    const FormComponent = () => {
      const [values, setValues] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
      });

      const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
      });

      const handleChange = (field: keyof typeof values) => (text: string) => {
        setValues(prev => ({ ...prev, [field]: text }));
        // Clear error when user starts typing
        if (errors[field]) {
          setErrors(prev => ({ ...prev, [field]: '' }));
        }
      };

      return (
        <View style={{ gap: 16, padding: 16 }}>
          <Input
            label="First Name"
            placeholder="Enter your first name"
            value={values.firstName}
            onChangeText={handleChange('firstName')}
            error={errors.firstName}
          />
          <Input
            label="Last Name"
            placeholder="Enter your last name"
            value={values.lastName}
            onChangeText={handleChange('lastName')}
            error={errors.lastName}
          />
          <Input
            label="Email Address"
            placeholder="user@example.com"
            value={values.email}
            onChangeText={handleChange('email')}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />
          <Input
            label="Password"
            placeholder="Enter your password"
            value={values.password}
            onChangeText={handleChange('password')}
            secureTextEntry
            error={errors.password}
          />
        </View>
      );
    };

    return <FormComponent />;
  },
};

export const InteractiveStates: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <Input label="Normal State" placeholder="Normal input" />
      <Input
        label="Focused State"
        placeholder="This input is focused"
        autoFocus
      />
      <Input
        label="With Value"
        placeholder="Input with value"
        value="Pre-filled value"
      />
      <Input
        label="Multiline Input"
        placeholder="Multiline input..."
        multiline
        numberOfLines={3}
        textAlignVertical="top"
      />
    </View>
  ),
};
