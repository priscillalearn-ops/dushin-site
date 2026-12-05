export const categories = {
  poem: { label: '詩', slug: 'poems', en: 'Poems' },
  prose: { label: '散文', slug: 'prose', en: 'Prose' },
  fiction: { label: '小說', slug: 'fiction', en: 'Fiction' },
} as const;
export type CategoryKey = keyof typeof categories;
