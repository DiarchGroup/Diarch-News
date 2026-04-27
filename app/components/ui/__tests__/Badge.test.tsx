import { render, screen } from '@testing-library/react';
import Badge from '../Badge';

describe('Badge Component', () => {
  it('renders the label correctly', () => {
    render(<Badge label="Technology" />);
    expect(screen.getByText('Technology')).toBeInTheDocument();
  });

  it('applies the subtle variant styles by default', () => {
    render(<Badge label="Sports" color="#FF0000" />);
    const badge = screen.getByText('Sports');
    expect(badge).toHaveStyle('background-color: rgba(255, 0, 0, 0.082)'); // #FF000015
    expect(badge).toHaveStyle('color: rgb(255, 0, 0)');
  });

  it('applies filled variant styles when specified', () => {
    render(<Badge label="Politics" color="#00FF00" variant="filled" />);
    const badge = screen.getByText('Politics');
    expect(badge).toHaveStyle('background-color: rgb(0, 255, 0)');
    expect(badge).toHaveStyle('color: rgb(255, 255, 255)');
  });

  it('applies outline variant styles when specified', () => {
    render(<Badge label="World" color="#0000FF" variant="outline" />);
    const badge = screen.getByText('World');
    expect(badge).toHaveStyle('border: 1px solid #0000FF');
    expect(badge).toHaveStyle('color: rgb(0, 0, 255)');
  });

  it('adds the pulse effect class when pulse is true', () => {
    render(<Badge label="BREAKING" pulse={true} />);
    const badge = screen.getByText('BREAKING').closest('span');
    expect(badge).toHaveClass('badge-breaking');
  });
});
