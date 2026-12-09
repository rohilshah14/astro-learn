
import { defineType, defineField } from "sanity";

export default defineType({
  name: "category",
  title: "Blog Categories",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Subcategory Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "parentCategory",
      title: "Parent Category",
      type: "reference",
      to: [{ type: "parentCategory" }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
  ],

  preview: {
    select: {
      title: "title",
      parent: "parentCategory.title",
    },
    prepare({ title, parent }) {
      return {
        title,
        subtitle: parent ? `Parent: ${parent}` : "No Parent",
      };
    },
  },
});
