import { render, screen, fireEvent } from '@testing-library/react-native';
import React from 'react';
import { Text, Pressable } from 'react-native';

import { UserProvider, useUser } from './UserContext';
import { SAMPLE_PROFILES } from '@/data/users';

function Probe() {
  const { currentUser, profiles, switchTo } = useUser();
  return (
    <>
      <Text testID="current-name">{currentUser.name}</Text>
      <Text testID="profile-count">{profiles.length}</Text>
      <Pressable testID="switch-to-devon" onPress={() => switchTo('u-devon')}>
        <Text>Switch</Text>
      </Pressable>
    </>
  );
}

describe('UserContext', () => {
  it('defaults to the first sample profile', async () => {
    await render(
      <UserProvider>
        <Probe />
      </UserProvider>,
    );
    expect(screen.getByTestId('current-name').props.children).toBe(SAMPLE_PROFILES[0].name);
    expect(screen.getByTestId('profile-count').props.children).toBe(SAMPLE_PROFILES.length);
  });

  it('switches the current user when switchTo is called', async () => {
    await render(
      <UserProvider>
        <Probe />
      </UserProvider>,
    );
    await fireEvent.press(screen.getByTestId('switch-to-devon'));
    expect(screen.getByTestId('current-name').props.children).toBe('Devon Park');
  });

  it('falls back to the first profile for an unknown id', async () => {
    function BadProbe() {
      const { currentUser, switchTo } = useUser();
      return (
        <Pressable testID="switch-bad" onPress={() => switchTo('does-not-exist')}>
          <Text testID="name">{currentUser.name}</Text>
        </Pressable>
      );
    }
    await render(
      <UserProvider>
        <BadProbe />
      </UserProvider>,
    );
    await fireEvent.press(screen.getByTestId('switch-bad'));
    expect(screen.getByTestId('name').props.children).toBe(SAMPLE_PROFILES[0].name);
  });

  it('throws when useUser is called outside a UserProvider', async () => {
    function Bare() {
      useUser();
      return null;
    }
    // Suppress the expected React error log for this negative test.
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Bare />)).rejects.toThrow('useUser must be used within a UserProvider');
    spy.mockRestore();
  });
});
