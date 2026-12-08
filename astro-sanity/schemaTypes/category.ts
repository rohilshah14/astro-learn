
import { defineType, defineField } from "sanity";

export default defineType({
  name: "category",
  title: "Blog Categories",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Category Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Category Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Category Description",
      type: "text",
      rows: 3,
    }),
  ],
});
