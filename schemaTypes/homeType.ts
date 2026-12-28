import {defineField, defineType} from 'sanity'

export const homeType = defineType({
  name: 'home',
  title: 'Home',
  type: 'document',
  fields: [
    defineField({
      name: 'header',
      type: 'string',
    }),
    defineField({
      name: 'currentRole',
      type: 'string',
    }),
    defineField({
      name: 'currentCompany',
      type: 'string',
    }),
    defineField({
      name: 'currentUrl',
      type: 'string',
    }),
    defineField({
      name: 'previousRole',
      type: 'string',
    }),
    defineField({
      name: 'previousCompany',
      type: 'string',
    }),
    defineField({
      name: 'previousUrl',
      type: 'string',
    }),
    defineField({
      name: 'description',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'resumeUrl',
      type: 'string',
    }),
  ],
})
