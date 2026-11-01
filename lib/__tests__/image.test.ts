import { getArticleImageUrl, getVideoImageUrl } from '../image';
import { Article, Video } from '@/types/content';

// Mock the urlForImage
jest.mock('@/lib/sanity', () => ({
  urlForImage: jest.fn((source) => {
    if (!source || !source.asset || !source.asset._ref) return null;
    return {
      width: () => ({
        height: () => ({
          fit: () => ({
            auto: () => ({
              url: () => `https://cdn.sanity.io/images/mock/${source.asset._ref}`,
            }),
          }),
        }),
      }),
    };
  }),
}));

describe('Image Utility Functions', () => {
  it('should use the brand image if no sanity image is provided for article', () => {
    const mockArticle = {
      _id: 'test-id',
      heroImage: null,
    } as unknown as Article;
    
    const url = getArticleImageUrl(mockArticle, 800, 500);
    expect(url).toBe('/diarch-news-logo.png');
  });

  it('should return sanity image url if valid sanity image is provided for article', () => {
    const mockArticle = {
      _id: 'test-id',
      heroImage: {
        asset: {
          _ref: 'image-123',
        },
      },
    } as unknown as Article;
    
    const url = getArticleImageUrl(mockArticle, 800, 500);
    expect(url).toBe('https://cdn.sanity.io/images/mock/image-123');
  });

  it('should use the brand image for video if no thumbnail is provided', () => {
    const mockVideo = {
      _id: 'vid-id',
      thumbnail: null,
    } as unknown as Video;

    const url = getVideoImageUrl(mockVideo, 480, 270);
    expect(url).toBe('/diarch-news-logo.png');
  });
});
