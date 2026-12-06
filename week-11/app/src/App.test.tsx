// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

test('V3 F1: changing a request invalidates its checked status', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Check availability' }));
  expect(screen.getByText('Available', { selector: 'p.result' })).toBeTruthy();

  fireEvent.change(screen.getByLabelText('Start'), { target: { value: '12:00' } });

  expect(screen.queryByText('Available', { selector: 'p.result' })).toBeNull();
  expect(screen.getByRole('button', { name: 'Explain availability' }).getAttribute('disabled')).not.toBeNull();
});
