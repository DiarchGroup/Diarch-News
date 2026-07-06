import { defineField, defineType } from 'sanity';

export const editionType = defineType({
  name: 'edition',
  title: 'Editions (Cities)',
  type: 'document',
  fields: [
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'city',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isDefault',
      title: 'Default edition',
      type: 'boolean',
      description: 'The edition shown first in the city selector. Mark only one.',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      validation: (rule) => rule.required().integer().positive(),
    }),
  ],
  preview: {
    select: {
      title: 'city',
      subtitle: 'slug.current',
    },
  },
});
