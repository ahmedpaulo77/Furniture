const base = import.meta.env.BASE_URL

/** صورة القطعة. لو الملف مش موجود، الكومبوننت بيرجع للمخطط الهندسي. */
export const productPhoto = (slug: string) => `${base}images/products/${slug}.jpg`

export const hasPhoto = (slug: string) => slugsWithPhoto.has(slug)

const slugsWithPhoto = new Set(['sanad', 'rukn', 'tay', 'mufrad', 'sath', 'lammah'])
