import React from 'react';
import { render, screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import userEvent from '@testing-library/user-event';
import ChatSystem from '../../../project/src/components/ChatSystem';

describe('ChatSystem', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it('allows sending a message', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<ChatSystem />);

    // initial message
    expect(screen.getByText(/Welcome to my stream/i)).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Type your message/i);
    await act(async () => {
      await user.type(input, 'Hello');
      await user.keyboard('{Enter}');
    });

    expect(await screen.findByText('Hello')).toBeInTheDocument();
  });

  it('filters tips correctly', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<ChatSystem />);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /Tips/i }));
    });

    expect(screen.getByText(/sent 100 tokens/i)).toBeInTheDocument();
    expect(screen.queryByText(/Welcome to my stream/i)).toBeNull();
  });
});
