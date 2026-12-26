import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.history.replaceState(null, '', '/');
});

test('the login form switches to registration and back', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByText('Sign Up'));
  expect(screen.getByPlaceholderText('First Name')).toBeInTheDocument();
  await user.click(screen.getByText('Sign In'));
  expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
});

test('a simulated sign-in preserves the email on the home route', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByPlaceholderText('Enter your email'), 'visitor@example.test');
  await user.type(screen.getByPlaceholderText('Password'), 'demo');
  await user.click(screen.getByRole('button', { name: 'Sign In' }));
  expect(await screen.findByText('visitor@example.test')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/Home');
});
