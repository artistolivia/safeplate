import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Pressable, Text } from 'react-native';

import { FoldersProvider, useFolders } from './FoldersContext';

function Probe({ placeId, userId }: { placeId: string; userId: string }) {
  const { folders, createFolder, toggleSave, isSaved, foldersContaining } = useFolders();
  return (
    <>
      <Text testID="folder-count">{folders.length}</Text>
      <Text testID="containing-count">{foldersContaining(placeId).length}</Text>
      <Pressable testID="create" onPress={() => createFolder('Girls trip')}>
        <Text>create</Text>
      </Pressable>
      {folders.map((f) => (
        <Pressable
          key={f.id}
          testID={`toggle-${f.id}`}
          onPress={() => toggleSave(f.id, placeId, userId)}
        >
          <Text>
            {f.name}:{isSaved(f.id, placeId) ? 'saved' : 'not-saved'}
          </Text>
        </Pressable>
      ))}
    </>
  );
}

describe('FoldersContext', () => {
  it("starts seeded from the demo circle's shared lists", async () => {
    await render(
      <FoldersProvider>
        <Probe placeId="new-place" userId="u-test" />
      </FoldersProvider>,
    );
    expect(screen.getByTestId('folder-count').props.children).toBe(2);
    expect(screen.getByTestId('containing-count').props.children).toBe(0);
  });

  it('creates a new named folder', async () => {
    await render(
      <FoldersProvider>
        <Probe placeId="new-place" userId="u-test" />
      </FoldersProvider>,
    );
    await fireEvent.press(screen.getByTestId('create'));
    expect(screen.getByTestId('folder-count').props.children).toBe(3);
    expect(screen.getByText(/Girls trip:not-saved/)).toBeTruthy();
  });

  it('toggles a place into and out of a folder', async () => {
    await render(
      <FoldersProvider>
        <Probe placeId="new-place" userId="u-test" />
      </FoldersProvider>,
    );
    await fireEvent.press(screen.getByTestId('create'));
    const toggleButtons = screen.getAllByText(/Girls trip/);
    await fireEvent.press(toggleButtons[0]);
    expect(screen.getByText(/Girls trip:saved/)).toBeTruthy();
    expect(screen.getByTestId('containing-count').props.children).toBe(1);

    await fireEvent.press(screen.getAllByText(/Girls trip/)[0]);
    expect(screen.getByText(/Girls trip:not-saved/)).toBeTruthy();
    expect(screen.getByTestId('containing-count').props.children).toBe(0);
  });

  it('throws when useFolders is called outside a FoldersProvider', async () => {
    function Bare() {
      useFolders();
      return null;
    }
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Bare />)).rejects.toThrow(
      'useFolders must be used within a FoldersProvider',
    );
    spy.mockRestore();
  });
});
