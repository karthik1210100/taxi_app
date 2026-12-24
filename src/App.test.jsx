import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders every section of the page', () => {
  render(<App />);

  [
    /reliable taxi services whenever you need/i,
    /why choose red taxi/i,
    /live map/i,
    /our taxi fleet/i,
    /what our customers say/i,
    /download our mobile app/i,
    /contact us/i,
  ].forEach((name) => {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  });
});

test('every navigation link points at one section that exists', () => {
  const { container } = render(<App />);

  const targets = [...container.querySelectorAll('nav a[href^="#"]')]
    .map((link) => link.getAttribute('href'))
    .filter((href) => href !== '#');

  expect(targets).not.toHaveLength(0);
  targets.forEach((href) => {
    expect(container.querySelectorAll(href), href).toHaveLength(1);
  });
});

test('submitting the contact form confirms and clears it', () => {
  render(<App />);
  const name = screen.getByPlaceholderText('Your Name');

  fireEvent.change(name, { target: { value: 'Asha' } });
  expect(name).toHaveValue('Asha');
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));

  expect(screen.getByRole('alert')).toHaveTextContent('Message sent successfully!');
  expect(name).toHaveValue('');
});
