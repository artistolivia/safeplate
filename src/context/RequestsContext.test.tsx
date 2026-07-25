import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Pressable, Text } from 'react-native';

import { RequestsProvider, useRequests } from './RequestsContext';

function Probe({ placeId }: { placeId: string }) {
  const { requestsForPlace, addRequest, upvote, hasUpvoted } = useRequests();
  const requests = requestsForPlace(placeId);
  return (
    <>
      <Text testID="count">{requests.length}</Text>
      <Text testID="top-votes">{requests[0]?.upvotes ?? 0}</Text>
      <Pressable
        testID="add"
        onPress={() => addRequest(placeId, 'u-adder', 'A dedicated fryer', 'protocol')}
      >
        <Text>add</Text>
      </Pressable>
      {requests.map((r) => (
        <Pressable key={r.id} testID={`upvote-${r.id}`} onPress={() => upvote(r.id, 'u-voter')}>
          <Text>
            {r.text}:{r.upvotes}:{hasUpvoted(r.id, 'u-voter') ? 'voted' : 'not-voted'}
          </Text>
        </Pressable>
      ))}
    </>
  );
}

describe('RequestsContext', () => {
  it('starts empty for a place with no seed requests', async () => {
    await render(
      <RequestsProvider>
        <Probe placeId="brand-new-place" />
      </RequestsProvider>,
    );
    expect(screen.getByTestId('count').props.children).toBe(0);
  });

  it('adds a new request that starts at 1 upvote (the requester counts as an upvoter)', async () => {
    await render(
      <RequestsProvider>
        <Probe placeId="brand-new-place" />
      </RequestsProvider>,
    );
    await fireEvent.press(screen.getByTestId('add'));
    expect(screen.getByTestId('count').props.children).toBe(1);
    expect(screen.getByTestId('top-votes').props.children).toBe(1);
  });

  it('lets a different user upvote, incrementing the count', async () => {
    await render(
      <RequestsProvider>
        <Probe placeId="brand-new-place" />
      </RequestsProvider>,
    );
    await fireEvent.press(screen.getByTestId('add'));
    const upvoteButtons = screen.getAllByText(/A dedicated fryer/);
    await fireEvent.press(upvoteButtons[0]);
    expect(screen.getByText(/A dedicated fryer:2:voted/)).toBeTruthy();
  });

  it('prevents the same user from upvoting the same request twice', async () => {
    await render(
      <RequestsProvider>
        <Probe placeId="brand-new-place" />
      </RequestsProvider>,
    );
    await fireEvent.press(screen.getByTestId('add'));
    const upvoteButtons = screen.getAllByText(/A dedicated fryer/);
    await fireEvent.press(upvoteButtons[0]);
    await fireEvent.press(screen.getAllByText(/A dedicated fryer/)[0]);
    expect(screen.getByText(/A dedicated fryer:2:voted/)).toBeTruthy();
  });

  it('sorts requests by upvotes descending', async () => {
    await render(
      <RequestsProvider>
        <Probe placeId="luna-ramen" />
      </RequestsProvider>,
    );
    // Luna Ramen seed requests: gyoza (22), dessert (9), kids portion (6).
    expect(screen.getByTestId('top-votes').props.children).toBe(22);
  });

  it('throws when useRequests is called outside a RequestsProvider', async () => {
    function Bare() {
      useRequests();
      return null;
    }
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Bare />)).rejects.toThrow(
      'useRequests must be used within a RequestsProvider',
    );
    spy.mockRestore();
  });
});
