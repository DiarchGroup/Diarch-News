import React from 'react';
import { render, screen } from '@testing-library/react';
import HeroCard from '../HeroCard';
import { Article } from '@/types/content';

// Mock next/image to avoid src parsing errors in jsdom
jest.mock('next/image', () => ({
  __esModule: true,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: ({ priority, fill, ...props }: any) => {
    void priority; void fill;
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

// Mock the image utility function to return a static URL
jest.mock('@/lib/image', () => ({
  getArticleImageUrl: jest.fn(() => 'https://mock-image-url.com/img.jpg'),
}));

const mockArticle: Article = {
  _id: '123',
  _type: 'article',
  title: 'Test Headline Title',
  slug: 'test-headline-title',
  excerpt: 'This is a test excerpt for the headline.',
  publishedAt: new Date().toISOString(),
  section: {
    _id: 'sec-1',
    _type: 'section',
    name: 'Technology',
    slug: 'technology',
    color: '#0000FF',
    order: 1,
  },
  author: {
    _id: 'auth-1',
    _type: 'author',
    name: 'John Doe',
    slug: 'john-doe',
  },
  heroImage: { _type: 'image', asset: { _ref: 'image-ref', _type: 'reference' } },
  topics: [],
  body: [],
  isFeatured: false,
  isBreaking: true,
  readingTime: 5,
};

describe('HeroCard Component', () => {
  it('renders the article title and excerpt', () => {
    render(<HeroCard article={mockArticle} />);
    expect(screen.getByText('Test Headline Title')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt for the headline.')).toBeInTheDocument();
  });

  it('renders the author name and section badge', () => {
    render(<HeroCard article={mockArticle} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Technology')).toBeInTheDocument();
  });

  it('renders the BREAKING badge if isBreaking is true', () => {
    render(<HeroCard article={mockArticle} />);
    expect(screen.getByText('BREAKING')).toBeInTheDocument();
  });

  it('contains a link to the article page', () => {
    render(<HeroCard article={mockArticle} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/technology/test-headline-title');
  });
});
