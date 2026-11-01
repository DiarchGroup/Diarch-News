import { render, screen, cleanup } from '@testing-library/react';
import AdSlot from '../AdSlot';

afterEach(cleanup);

test.each([
  [300, 100, 'homes-mobile', 'https://www.grihabandhu.com/'],
  [300, 250, 'go-square', 'https://www.diarchgo.com'],
  [300, 600, 'homes-tall', 'https://www.grihabandhu.com/'],
  [728, 90, 'a', 'https://www.diarchgo.com'],
  [728, 90, 'b', 'https://www.diarchgo.com'],
  [970, 90, 'homes-wide', 'https://www.grihabandhu.com/'],
])('links %ix%i creative to the intended destination', (width, height, slotId, destination) => {
  render(<AdSlot width={width} height={height} slotId={slotId} />);
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', destination);
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  expect(link).toHaveAttribute('rel', expect.stringContaining('sponsored'));
  expect(link.querySelector('img')).toBeInTheDocument();
});
