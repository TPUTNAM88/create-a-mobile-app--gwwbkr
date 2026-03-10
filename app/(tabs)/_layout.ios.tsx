
import React from 'react';
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="(home)">
        <Label>Calculator</Label>
        <Icon sf={{ default: 'bolt', selected: 'bolt.fill' }} drawable="flash-on" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
