
import { defineType, defineField } from "sanity";

export default defineType({
  name: "category",
  title: "Blog Categories",
  type: "document",

  fields: [
    defineField({
      name: "parentCategory",
      title: "Parent Category",
      type: "string",
      options: {
        list: [
          { title: "Design", value: "design" },
          { title: "Development", value: "development" },
          { title: "Marketing", value: "marketing" },
          { title: "Company", value: "company" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "title",
      title: "Subcategory Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Subcategory Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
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
      parentCategory: "parentCategory",
    },
    prepare({ title, parentCategory }) {
      return {
        title,
        subtitle: parentCategory
          ? `Parent: ${parentCategory}`
          : "No Parent",
      };
    },
  },
});
