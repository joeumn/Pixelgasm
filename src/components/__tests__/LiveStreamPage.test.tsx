import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LiveStreamPage from '../../../project/src/components/LiveStreamPage';

describe('LiveStreamPage', () => {
  it('updates token balance after tipping and opens purchase modal', async () => {
    const user = userEvent.setup();
    render(<LiveStreamPage />);

    // initial balance
    expect(screen.getByText('2,450')).toBeInTheDocument();

    // tip 50 tokens
    const tipButton = screen.getAllByRole('button', { name: /^50$/ })[0];
    await user.click(tipButton);
    expect(await screen.findByText('2,400')).toBeInTheDocument();

    // open purchase modal
    await user.click(screen.getByRole('button', { name: /Buy More Tokens/i }));
    expect(screen.getByText(/Purchase Tokens/i)).toBeInTheDocument();
  });
});
