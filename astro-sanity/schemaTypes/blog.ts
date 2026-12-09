
import { defineArrayMember, defineField, defineType } from "sanity";
import blogTable from "./blogTable";

export default defineType({
  name: "blog",
  title: "Blog",
  type: "document",

  groups: [
    {
      name: "content",
      title: "Blog Content",
      default: true,
    },
    {
      name: "seo",
      title: "SEO Metadata",
    },
    {
      name: "faqs",
      title: "Frequently Asked Questions",
    },
  ],

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "content",
      options: {
        hotspot: true,
        accept: "image/jpeg, image/png, image/webp",
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
        }),
      ],
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      group: "content",
    }),

    defineField({
      name: "content",
      title: "Content",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
          },
        }),
defineArrayMember({
  type: "blogTable",
}),
        defineArrayMember({
          type: "image",
          options: {
            hotspot: true,
          },
        }),
      ],
    }),

    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
      group: "content",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "category",
      title: "Blog Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
      description: "SEO title for search engines.",
    }),

    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
      group: "seo",
      description: "Meta description for search engine results.",
    }),

    defineField({
      name: "seoImage",
      title: "SEO / Social Sharing Image",
      type: "image",
      group: "seo",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "noIndex",
      title: "No Index",
      type: "boolean",
      group: "seo",
      initialValue: false,
      description: "Prevent search engines from indexing this blog.",
    }),
    defineField({
      name: "faqs",
      title: "Frequently Asked Questions",
      type: "array",
      group: "faqs",
      description: "Add multiple questions and answers. This section is optional.",
      of: [
        defineArrayMember({
          type: "object",
          title: "FAQ Item",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
            }),

            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 4,
            }),
          ],

          preview: {
            select: {
              title: "question",
              subtitle: "answer",
            },
            prepare({ title, subtitle }) {
              return {
                title: title || "New FAQ",
                subtitle: subtitle,
              };
            },
          },
        }),
      ],
    }),
  ],
});
