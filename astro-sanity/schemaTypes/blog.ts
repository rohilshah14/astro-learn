import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'blog',
  title: 'Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
        type: 'string',
      validation: (rule) => rule.required(),
    }),
      defineField({
  name: 'coverImage',
  title: 'Cover Image',
  type: 'image',
  options: {
    hotspot: true,
    accept: 'image/jpeg, image/png, image/webp',
  },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative Text',
      type: 'string',
    }),
  ],
}),
    defineField({
      name: 'description',
      title: 'Description',
        type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
  name: 'content',
  title: 'Content',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      // Limit heading options
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'Quote', value: 'blockquote' },
      ],
      // Limit inline formatting
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
      },
    }),
    // Allow block-level images inside the rich text editor
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
    }),
  ],
    }),
defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
    }),
  ],
})
