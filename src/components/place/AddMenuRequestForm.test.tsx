import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';

import { AddMenuRequestForm } from './AddMenuRequestForm';

describe('AddMenuRequestForm', () => {
  it('disables submit until there is non-whitespace text', async () => {
    const onSubmit = jest.fn();
    await render(<AddMenuRequestForm onSubmit={onSubmit} />);

    await fireEvent.press(screen.getByTestId('submit-request'));
    expect(onSubmit).not.toHaveBeenCalled();

    await fireEvent.changeText(screen.getByTestId('new-request-input'), '   ');
    await fireEvent.press(screen.getByTestId('submit-request'));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits with the default "menu" tag and clears the form', async () => {
    const onSubmit = jest.fn();
    await render(<AddMenuRequestForm onSubmit={onSubmit} />);

    await fireEvent.changeText(screen.getByTestId('new-request-input'), 'More GF sides');
    await fireEvent.press(screen.getByTestId('submit-request'));

    expect(onSubmit).toHaveBeenCalledWith('More GF sides', 'menu');
    expect(screen.getByTestId('new-request-input').props.value).toBe('');
  });

  it('lets the user pick "protocol" before submitting', async () => {
    const onSubmit = jest.fn();
    await render(<AddMenuRequestForm onSubmit={onSubmit} />);

    await fireEvent.changeText(screen.getByTestId('new-request-input'), 'Dedicated fryer');
    await fireEvent.press(screen.getByTestId('request-tag-protocol'));
    await fireEvent.press(screen.getByTestId('submit-request'));
    expect(onSubmit).toHaveBeenCalledWith('Dedicated fryer', 'protocol');
  });

  it('resets the tag back to "menu" after a successful submit', async () => {
    const onSubmit = jest.fn();
    await render(<AddMenuRequestForm onSubmit={onSubmit} />);

    await fireEvent.press(screen.getByTestId('request-tag-protocol'));
    await fireEvent.changeText(screen.getByTestId('new-request-input'), 'First request');
    await fireEvent.press(screen.getByTestId('submit-request'));

    await fireEvent.changeText(screen.getByTestId('new-request-input'), 'Second request');
    await fireEvent.press(screen.getByTestId('submit-request'));
    expect(onSubmit).toHaveBeenLastCalledWith('Second request', 'menu');
  });
});
