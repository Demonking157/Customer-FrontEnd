import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

vi.mock('./api.js', () => ({
  submitCustomer: vi.fn()
}));

import App from './App.jsx';

describe('customer form', () => {
  it('renders all ten customer inputs', () => {
    render(<App />);

    expect(screen.getByLabelText('Full name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone')).toBeInTheDocument();
    expect(screen.getByLabelText('Date of birth')).toBeInTheDocument();
    expect(screen.getByLabelText('Address')).toBeInTheDocument();
    expect(screen.getByLabelText('City')).toBeInTheDocument();
    expect(screen.getByLabelText('State')).toBeInTheDocument();
    expect(screen.getByLabelText('Postal code')).toBeInTheDocument();
    expect(screen.getByLabelText('Occupation')).toBeInTheDocument();
    expect(screen.getByLabelText('Annual income')).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Submit registration'
      })
    ).toBeInTheDocument();
  });
});