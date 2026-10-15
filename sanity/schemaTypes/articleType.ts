import { defineArrayMember, defineField, defineType } from 'sanity';
import { slugifyArticleTitle } from '@/lib/slug';

export const articleType = defineType({
  name: 'article',
  title: 'Articles',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 90,
        slugify: slugifyArticleTitle,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'legacySlugs',
      title: 'Legacy slugs',
      type: 'array',
      of: [{ type: 'string' }],
      hidden: true,
      readOnly: true,
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
        }),
        defineArrayMember({
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
        }),
        defineField({
          name: 'caption',
          title: 'Caption',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'section',
      title: 'Section',
      type: 'reference',
      to: [{ type: 'section' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subSection',
      title: 'Sub-Section',
      type: 'reference',
      to: [{ type: 'subSection' }],
    }),
    defineField({
      name: 'topics',
      title: 'Topics',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'topic' }] }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
    }),
    defineField({
      name: 'scheduledAt',
      title: 'Scheduled at',
      type: 'datetime',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured story',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isBreaking',
      title: 'Breaking news',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'readingTime',
      title: 'Reading time (minutes)',
      type: 'number',
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({
      name: 'views',
      title: 'Views',
      type: 'number',
      initialValue: 0,
      readOnly: true,
      description: 'Auto-incremented on the site. Not editable.',
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'ogImage',
      title: 'Open Graph image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      options: {
        list: [
          { title: 'English', value: 'en' },
          { title: 'Hindi', value: 'hi' },
        ],
        layout: 'radio',
      },
      initialValue: 'en',
      // Editors kept publishing Hindi stories with the default 'en', leaking them into the English site.
      validation: (rule) =>
        rule.custom((value, { document }) =>
          value !== 'hi' && /[ऀ-ॿ]/.test(String(document?.title ?? ''))
            ? 'Title is in Hindi — set Language to Hindi'
            : true
        ),
    }),
    defineField({
      name: 'hindiCategory',
      title: 'Hindi Category',
      type: 'string',
      description: 'Only for Hindi articles',
      options: {
        list: [
          { title: 'राष्ट्रीय', value: 'rashtriya' },
          { title: 'राज्य',     value: 'rajya' },
          { title: 'खेल',       value: 'khel' },
          { title: 'मनोरंजन',  value: 'manoranjan' },
          { title: 'व्यापार',  value: 'vyapaar' },
          { title: 'तकनीक',    value: 'taknik' },
          { title: 'विदेश',    value: 'videsh' },
        ],
      },
      hidden: ({ document }) => document?.language !== 'hi',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'section.name',
      media: 'heroImage',
    },
  },
});
