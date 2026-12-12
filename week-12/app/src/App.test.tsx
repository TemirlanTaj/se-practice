// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

test('T1: the page shows the availability fields, result code, and fixed bookings', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Check availability' }));

  const result = screen.getByRole('status', { name: 'Availability result' });
  expect(within(result).getByText('true')).toBeTruthy();
  expect(within(result).getByText('available', { selector: 'code' })).toBeTruthy();
  expect(within(result).getByText(/Room A-101 is available/)).toBeTruthy();
  expect(screen.getByText('B1')).toBeTruthy();
  expect(screen.getByText('B2')).toBeTruthy();
});

test('T2: an overlapping request displays the overlap reason', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Start'), { target: { value: '10:30' } });
  fireEvent.click(screen.getByRole('button', { name: 'Check availability' }));

  expect(screen.getByText('overlap', { selector: 'code' })).toBeTruthy();
});

test('T4: changing the duration clears the old result and reports invalid_time', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Check availability' }));
  expect(screen.getByRole('status')).toBeTruthy();

  fireEvent.change(screen.getByLabelText('Duration (minutes)'), { target: { value: '0' } });
  expect(screen.queryByRole('status')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Check availability' }));

  expect(screen.getByText('invalid_time', { selector: 'code' })).toBeTruthy();
});
