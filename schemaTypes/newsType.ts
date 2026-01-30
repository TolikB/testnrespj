import {defineField, defineType} from 'sanity'

export const newsType = defineType({
  name: 'news',
  title: 'News',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва',
      type: 'string',
      validation: rule => rule.required(),
    }),

    // --- ДОДАЙ ЦЕ ПОЛЕ ---
    defineField({
      name: 'slug',
      title: 'Слаг (URL-посилання)',
      type: 'slug',
      options: {
        source: 'title', // генерувати автоматично з назви
        maxLength: 96,
      },
      validation: rule => rule.required(),
    }),
    // ---------------------

    defineField({
      name: 'category',
      title: 'Категорія',
      type: 'string',
      options: {
        list: [
          {title: 'Політика', value: 'politics'},
          {title: 'Економіка', value: 'economy'},
          {title: 'Війна', value: 'war'},
          {title: 'Технології', value: 'tech'},
          {title: 'Інше', value: 'other'},
        ],
        layout: 'radio',
      },
      validation: rule => rule.required(),
    }),

    defineField({
      name: 'publishedAt', // Змінив 'date' на 'publishedAt', щоб збігалося з твоїм NEWS_QUERY
      title: 'Дата публікації',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: rule => rule.required(),
    }),

    defineField({
      name: 'backgroundImage',
      title: 'Фон новини',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: rule => rule.required(),
    }),

    defineField({
      name: 'content',
      title: 'Текст новини',
      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
  // ... preview залишається таким самим
})