import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TokenWallet from '../../../project/src/components/TokenWallet';

describe('TokenWallet', () => {
  it('displays balance and handles purchase click', () => {
    const onPurchaseClick = jest.fn();
    render(<TokenWallet balance={1234} onPurchaseClick={onPurchaseClick} />);

    expect(screen.getByText(/My Tokens/i)).toBeInTheDocument();
    expect(screen.getByText('1,234')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Buy More Tokens/i }));
    expect(onPurchaseClick).toHaveBeenCalled();
  });
});
