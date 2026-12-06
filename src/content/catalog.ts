/**
 * كتالوج دار — كل المحتوى والأسعار هنا.
 */

export const brand = {
  name: 'دار',
  latin: 'DAR FURNITURE',
  tagline: 'أثاث بيتعمل على مقاسك',
  phone: '201000000000',
  phoneLabel: '0100 000 0000',
  email: 'hello@dar.example',
  city: 'القاهرة · الجيزة',
  address: 'الورشة: المنطقة الصناعية، الجيزة',
  hours: 'السبت – الخميس · ١٠ ص إلى ٧ م',
  delivery: 'تسليم ٣–٤ أسابيع',
  warranty: 'ضمان ٥ سنين على الهيكل',
  since: '٢٠١٦',
}

export type ArtKind = 'sofa' | 'corner' | 'bed' | 'chair' | 'table'

export interface Category {
  id: string
  name: string
  note: string
}

export const categories: Category[] = [
  { id: 'sofas', name: 'كنب', note: 'قطع الجلوس الأساسية' },
  { id: 'chairs', name: 'فوتيهات', note: 'قطعة واحدة، حضور كامل' },
  { id: 'tables', name: 'طاولات', note: 'خشب و رخام' },
]

export interface Fabric {
  id: string
  label: string
  note: string
  hex: string
  multiplier: number
}

export const fabrics: Fabric[] = [
  { id: 'linen', label: 'كتان طبيعي', note: 'يتنفس · للاستخدام اليومي', hex: '#CBB79A', multiplier: 1 },
  { id: 'cotton', label: 'قطن أوف-وايت', note: 'ناعم · قابل للغسل بالبخار', hex: '#E3DACA', multiplier: 1.05 },
  { id: 'chenille', label: 'شينيل رمادي', note: 'متين · مقاوم للتكتّل', hex: '#8E8B86', multiplier: 1.18 },
  { id: 'velvet-green', label: 'قطيفة أخضر', note: 'لمعة خفيفة · دافئ', hex: '#4F6355', multiplier: 1.3 },
  { id: 'velvet-navy', label: 'مخمل كحلي', note: 'فخم · بيلمع مع الإضاءة', hex: '#2E3A4E', multiplier: 1.55 },
  { id: 'leather', label: 'جلد طبيعي', note: 'بيعتّق مع الوقت', hex: '#6B4A34', multiplier: 2.1 },
]

export interface ProductSize {
  id: string
  label: string
  widthCm: number
  depthCm: number
  delta: number
  seats: number
}

export interface Option {
  id: string
  label: string
  note?: string
  hex?: string
  delta?: number
  multiplier?: number
}

export interface Group {
  id: string
  label: string
  hint?: string
  kind: 'fabric' | 'choice' | 'extra'
  options: Option[]
}

export interface Product {
  slug: string
  name: string
  category: string
  kind: ArtKind
  tagline: string
  blurb: string
  story: string
  base: number
  ratePerMeter: number
  seats: number
  sizes: ProductSize[]
  groups: Group[]
  featured?: boolean
}

const fabricGroup: Group = {
  id: 'fabric',
  label: 'القماش',
  hint: 'السعر بيتغيّر حسب القماش',
  kind: 'fabric',
  options: fabrics.map((f) => ({
    id: f.id,
    label: f.label,
    note: f.note,
    hex: f.hex,
    multiplier: f.multiplier,
  })),
}

const legGroup: Group = {
  id: 'legs',
  label: 'الأرجل',
  kind: 'choice',
  options: [
    { id: 'beech', label: 'خشب زان', note: 'لون طبيعي دافئ', hex: '#8A5B3B', delta: 0 },
    { id: 'metal', label: 'معدن مطفي', note: 'أسود · يرفع ٢ سم', hex: '#2B2B2B', delta: 900 },
    { id: 'hidden', label: 'قاعدة مخفية', note: 'شكل أرضي', hex: '#3A3A3A', delta: 400 },
  ],
}

const extrasGroup: Group = {
  id: 'extras',
  label: 'إضافات',
  hint: 'اختياري',
  kind: 'extra',
  options: [
    { id: 'pillows', label: '٢ وسادة ديكور', note: 'بنفس القماش', delta: 1200 },
    { id: 'springs', label: 'حشوة سوست', note: 'مقعد أطرى', delta: 2200 },
    { id: 'shield', label: 'طبقة مقاومة للسوائل', note: 'مهمة لو فيه أطفال', delta: 1500 },
    { id: 'install', label: 'فك وتركيب', note: 'داخل القاهرة والجيزة', delta: 800 },
  ],
}

const finishGroup: Group = {
  id: 'finish',
  label: 'التشطيب',
  hint: 'خشب أو رخام',
  kind: 'choice',
  options: [
    { id: 'oak', label: 'بلوط طبيعي', note: 'دهان مطفي', hex: '#C39A6B', delta: 0 },
    { id: 'walnut', label: 'جوز داكن', note: 'زيت طبيعي', hex: '#6B4A34', delta: 1600 },
    { id: 'marble', label: 'رخام', note: 'سطح رخام ٢ سم', hex: '#E6E1D8', delta: 5400 },
  ],
}

export const products: Product[] = [
  {
    slug: 'sanad',
    name: 'سند',
    category: 'sofas',
    kind: 'sofa',
    tagline: 'كنبة ٣ مقاعد',
    blurb: 'خط أساسي بضهر عالي وحدود ناعمة — من ١٨٠ لـ ٢٦٠ سم.',
    story:
      'سند هي أول موديل عملناه في الورشة سنة ٢٠١٦، ومن ساعتها بقى المرجع: ضهر عالي يستند عليه الكتف، وحشوة سوست بتفضل ثابتة بعد سنين. كل ما تختار قماش أتقل، الهيكل بيتقوّى معاه.',
    base: 3500,
    ratePerMeter: 4200,
    seats: 3,
    featured: true,
    sizes: [
      { id: 's180', label: '١٨٠ سم · مقعدين ونص', widthCm: 180, depthCm: 92, delta: 0, seats: 3 },
      { id: 's220', label: '٢٢٠ سم · ٣ مقاعد', widthCm: 220, depthCm: 95, delta: 900, seats: 3 },
      { id: 's260', label: '٢٦٠ سم · ٣ مقاعد واسعة', widthCm: 260, depthCm: 95, delta: 1900, seats: 3 },
    ],
    groups: [fabricGroup, legGroup, extrasGroup],
  },
  {
    slug: 'rukn',
    name: 'ركن',
    category: 'sofas',
    kind: 'corner',
    tagline: 'ركنة زاوية',
    blurb: 'زاوية L بمسند مريح، والشيزلونج يمين أو شمال حسب الغرفة.',
    story:
      'ركن اتعملت لشقة في المعادي مساحتها ٩٠ متر، وكانت المشكلة إن الركنة العادية بتقفل الصالة. فصمّمناها بضهر منخفض ٨ سم عن سند، وشيزلونج مفتوح من غير مسند، عشان الغرفة تبان أوسع.',
    base: 5200,
    ratePerMeter: 4800,
    seats: 4,
    featured: true,
    sizes: [
      { id: 'c260', label: '٢٦٠ سم · زاوية صغيرة', widthCm: 260, depthCm: 160, delta: 0, seats: 4 },
      { id: 'c300', label: '٣٠٠ سم · زاوية متوسطة', widthCm: 300, depthCm: 170, delta: 1500, seats: 4 },
      { id: 'c340', label: '٣٤٠ سم · زاوية كبيرة', widthCm: 340, depthCm: 175, delta: 2800, seats: 5 },
    ],
    groups: [fabricGroup, legGroup, extrasGroup],
  },
  {
    slug: 'tay',
    name: 'طيّ',
    category: 'sofas',
    kind: 'bed',
    tagline: 'كنبة سرير',
    blurb: 'نهارية بتفتح سرير ١٤٠ سم — للمكاتب والشقق الصغيرة.',
    story:
      'طيّ اتصممت لعميل بيشتغل من البيت وعنده غرفة ضيوف صغيرة. المطلوب كان: تبقى كنبة نهارًا وسرير بالليل، من غير ما تبان «حاجة بتفتح». الميكانيزم تحت المقعد، والسطح بيتفرد بميل خفيف.',
    base: 4800,
    ratePerMeter: 5000,
    seats: 3,
    sizes: [
      { id: 'b200', label: '٢٠٠ سم · سرير ١٤٠', widthCm: 200, depthCm: 98, delta: 0, seats: 3 },
      { id: 'b230', label: '٢٣٠ سم · سرير ١٦٠', widthCm: 230, depthCm: 100, delta: 1200, seats: 3 },
    ],
    groups: [fabricGroup, legGroup, extrasGroup],
  },
  {
    slug: 'mufrad',
    name: 'مفرد',
    category: 'chairs',
    kind: 'chair',
    tagline: 'فوتيه',
    blurb: 'قطعة واحدة بحضور كامل — بتقعد مع كنبة أو لوحدها.',
    story:
      'مفرد هي القطعة اللي بنستخدمها في كل جلسة تصوير. عرضها ١٠٠ سم، لكن قعادتها عميقة ٦٠ سم، عشان حد طويل يقدر يقعد فيها ساعة من غير ما يتنقل.',
    base: 2400,
    ratePerMeter: 5200,
    seats: 1,
    featured: true,
    sizes: [
      { id: 'h95', label: '٩٥ سم · عرض قياسي', widthCm: 95, depthCm: 88, delta: 0, seats: 1 },
      { id: 'h110', label: '١١٠ سم · عرض واسع', widthCm: 110, depthCm: 90, delta: 1100, seats: 1 },
    ],
    groups: [fabricGroup, legGroup, extrasGroup],
  },
  {
    slug: 'sath',
    name: 'سطح',
    category: 'tables',
    kind: 'table',
    tagline: 'طاولة قهوة',
    blurb: 'سطح بلوط أو رخام، وقاعدة معدنية نحيفة.',
    story:
      'سطح اتصممت عشان تشيل كوباية وحاجة مقرمشة، وتحتها جرجارة تخزين. ارتفاع ٣٨ سم — أقل من المعتاد، عشان تبان خفيفة في وسط الصالة.',
    base: 6200,
    ratePerMeter: 0,
    seats: 0,
    sizes: [
      { id: 'm100', label: '١٠٠ × ٦٠ سم', widthCm: 100, depthCm: 60, delta: 0, seats: 0 },
      { id: 'm120', label: '١٢٠ × ٦٠ سم', widthCm: 120, depthCm: 60, delta: 900, seats: 0 },
      { id: 'm140', label: '١٤٠ × ٧٠ سم', widthCm: 140, depthCm: 70, delta: 1700, seats: 0 },
    ],
    groups: [finishGroup, extrasGroup],
  },
  {
    slug: 'lammah',
    name: 'لمّة',
    category: 'tables',
    kind: 'table',
    tagline: 'طاولة سفرة',
    blurb: 'من ٦ لـ ١٠ أفراد، بقاعدة تتحمل الاستخدام اليومي.',
    story:
      'لمّة بتتبني بالسنتيمتر اللي يناسب أكلك: ١٦٠ سم لأربعة، ٢٠٠ لستة، ٢٤٠ لتمانية. القاعدة معدنية مدهونة إلكتروستاتيك، والسطح بيتثبت من تحت — يعني مفيش مسامير ظاهرة.',
    base: 18500,
    ratePerMeter: 0,
    seats: 6,
    sizes: [
      { id: 'n160', label: '١٦٠ × ٩٠ سم · ٤–٦ أفراد', widthCm: 160, depthCm: 90, delta: 0, seats: 4 },
      { id: 'n200', label: '٢٠٠ × ١٠٠ سم · ٦–٨ أفراد', widthCm: 200, depthCm: 100, delta: 2400, seats: 6 },
      { id: 'n240', label: '٢٤٠ × ١٠٠ سم · ٨–١٠ أفراد', widthCm: 240, depthCm: 100, delta: 4200, seats: 8 },
    ],
    groups: [finishGroup, extrasGroup],
  },
]

export const finance = {
  downPayments: [0, 10, 20, 30],
  months: [6, 9, 12],
  note: 'تقسيط داخلي بدون فوائد — بيتحدد مع فريق البيع.',
}

export const steps = [
  {
    n: '٠١',
    title: 'القياس',
    body: 'بتقولنا مقاس المكان، أو تبعت صورة للغرفة. بنحدد العرض اللي يناسب الممر والفاتحة.',
  },
  {
    n: '٠٢',
    title: 'الموديل والقماش',
    body: 'بتختار من الكتالوج، وبنبعتلك عينات قماش تلمسها قبل ما تدفع أي حاجة.',
  },
  {
    n: '٠٣',
    title: 'التصنيع',
    body: 'الهيكل خشب موسكي مجفف، والحشوة سوست منفصلة. التصنيع ٣–٤ أسابيع.',
  },
  {
    n: '٠٤',
    title: 'التسليم',
    body: 'بنجهز، بنركب، وبنسيب معاك كارت الضمان وطريقة العناية بالقماش.',
  },
]

export const faqs = [
  {
    q: 'ينفع أغيّر المقاس بعد الطلب؟',
    a: 'قبل بدء التصنيع بأي وقت، التغيير مجاني. بعد القص بيتم حساب فرق الخامة فقط.',
  },
  {
    q: 'في عينات قماش؟',
    a: 'أيوه، بنبعت عينات مجانًا داخل القاهرة والجيزة، وبقية المحافظات بتكلفة الشحن.',
  },
  {
    q: 'الضمان بيغطي إيه؟',
    a: 'الهيكل والحشوة ٥ سنين، والميكانيزم في كنبة السرير ٣ سنين. القماش بيختلف حسب نوعه.',
  },
  {
    q: 'بتوصلوا خارج القاهرة؟',
    a: 'بنشحن لكل المحافظات، والتغليف خشب للتأمين في السفر.',
  },
]




