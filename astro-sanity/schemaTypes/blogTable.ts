
import { defineType, defineField } from "sanity";

export default defineType({
  name: "blogTable",
  title: "Comparison Table",
  type: "object",

  fields: [
    defineField({
      name: "title",
      title: "Table Title",
      type: "string",
    }),

    defineField({
      name: "headers",
      title: "Column Headers",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(2),
    }),

    defineField({
      name: "rows",
      title: "Table Rows",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "cells",
              title: "Column Values",
              type: "array",
              of: [{ type: "text" }],
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              cells: "cells",
            },
            prepare({ cells }) {
              return {
                title: cells?.join(" | ") || "New Row",
              };
            },
          },
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: "title",
    },
    prepare({ title }) {
      return {
        title: title || "Comparison Table",
      };
    },
  },
});
