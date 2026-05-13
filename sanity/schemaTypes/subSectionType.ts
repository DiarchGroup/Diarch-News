import { defineField, defineType } from 'sanity';

export const subSectionType = defineType({
  name: 'subSection',
  title: 'Sub-Sections',
  type: 'document',
  fields: [
    defineField({ name: 'name',      title: 'Name (English)', type: 'string', validation: r => r.required() }),
    defineField({ name: 'hindiName', title: 'Name (Hindi)',   type: 'string' }),
    defineField({ name: 'slug',      title: 'Slug',           type: 'slug', options: { source: 'name', maxLength: 96 }, validation: r => r.required() }),
    defineField({ name: 'section',   title: 'Section',        type: 'reference', to: [{ type: 'section' }], validation: r => r.required() }),
    defineField({ name: 'order',     title: 'Order',          type: 'number' }),
  ],
  preview: { select: { title: 'name', subtitle: 'section.name' } },
});
