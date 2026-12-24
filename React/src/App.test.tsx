import { render } from '@testing-library/react';
import App from './App.tsx';

test('renders the DevExtreme widget', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dx-widget')).toBeInTheDocument();
});
