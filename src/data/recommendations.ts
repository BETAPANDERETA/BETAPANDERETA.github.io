// Recommendations section.
// `recommendations` = bilingual text (quote extract, name, role). `recCards` =
// photo + link, SAME ORDER as `recommendations`. href goes to LinkedIn or to a
// PDF in public/docs/. A card with no href is not clickable.
// To add: add a row to BOTH arrays at the same position + a photo in
// public/images/recommendations/<slug>/photo.webp (and a PDF if it is a letter).

const LINKEDIN_RECS = 'https://www.linkedin.com/in/leonardo-betancur-diaz-ab82b5228/details/recommendations';

// `logo` = company logo shown in the hover overlay. `companyLogo` = small logo
// shown inline under the name instead of the company text (empty = keep text).
export const recCards = [
  { slug: 'clinton-crumpler', photo: '/images/recommendations/clinton-crumpler/photo.webp', logo: '/images/logos/studios/dekogon.svg', companyLogo: '/images/logos/studios/dekogon.svg', href: LINKEDIN_RECS },
  { slug: 'matt-cexwish', photo: '/images/recommendations/matt-cexwish/photo.webp', logo: '/images/logos/studios/gamecan.svg', companyLogo: '', href: LINKEDIN_RECS },
  { slug: 'zoi-vitsentzou', photo: '/images/recommendations/zoi-vitsentzou/photo.webp', logo: '/images/logos/studios/magicmedia.svg', companyLogo: '/images/logos/studios/magicmedia.svg', href: '/docs/zoi-vitsentzou.pdf' },
  { slug: 'daniel-rodriguez', photo: '/images/recommendations/daniel-rodriguez/photo.webp', logo: '', companyLogo: '', href: LINKEDIN_RECS },
  { slug: 'zoe-shan', photo: '/images/recommendations/zoe-shan/photo.webp', logo: '/images/logos/studios/wingfox.svg', companyLogo: '/images/logos/studios/wingfox.svg', href: '/docs/zoe-shan.pdf' },
] as const;

// `title` = job title. `company` = text used only when the card has no companyLogo.
export const recommendations = {
  en: [
    {
      quote: 'He built out the entire space efficiently, with a strong eye for detail and design. The final result was high-quality and delivered on time. Would absolutely recommend working with him.',
      name: 'Clinton Crumpler',
      title: 'Studio Head',
      company: 'Dekogon',
    },
    {
      quote: 'Leonardo consistently delivers outstanding work that meets and exceeds our high-quality benchmarks. His dedication, creativity, and willingness to go above and beyond make him an invaluable asset to any team.',
      name: 'Matt Cexwish',
      title: 'Head of Art',
      company: 'SZUM Games · ex-CD Projekt Red',
    },
    {
      quote: 'Leonardo demonstrated high levels of creativity, technical expertise, and professionalism. I am confident that he will be a valuable asset to any team he joins.',
      name: 'Zoi Vitsentzou',
      title: 'Senior VP',
      company: 'Magic Media',
    },
    {
      quote: 'He takes raw ideas and turns them into clean, detailed, and highly realistic models that elevate the entire project. Someone you can rely on, easy to collaborate with, and always delivers.',
      name: 'Daniel Rodríguez',
      title: 'Senior Site Reliability Engineer',
      company: 'Amadeus',
    },
    {
      quote: 'He has a great passion for artistic creation, can work independently, and is able to effectively multi-task. He would be an asset to any employer and I recommend him for any endeavour he chooses to pursue.',
      name: 'Zoe Shan',
      title: 'Business Director',
      company: 'Wingfox',
    },
  ],
  zh: [
    {
      quote: '他高效地搭建了整个场景，对细节与设计有敏锐的眼光。最终成果质量很高且按时交付。我强烈推荐与他合作。',
      name: 'Clinton Crumpler',
      title: 'Studio Head',
      company: 'Dekogon',
    },
    {
      quote: 'Leonardo 的作品始终出色，达到甚至超越我们的高质量标准。他的投入、创造力与超越本职的态度，让他成为任何团队的宝贵财富。',
      name: 'Matt Cexwish',
      title: 'Head of Art',
      company: 'SZUM Games · 前 CD Projekt Red',
    },
    {
      quote: 'Leonardo 展现了极高的创造力、技术专长与专业素养。我相信他会成为任何团队的宝贵一员。',
      name: 'Zoi Vitsentzou',
      title: 'Senior VP',
      company: 'Magic Media',
    },
    {
      quote: '他能把原始想法转化为干净、细致、高度写实的模型，提升整个项目。可靠、易于协作，总能交付成果。',
      name: 'Daniel Rodríguez',
      title: 'Senior Site Reliability Engineer',
      company: 'Amadeus',
    },
    {
      quote: '他对艺术创作充满热情，能够独立工作，并有效地同时处理多项任务。他会成为任何雇主的财富，我推荐他追求任何目标。',
      name: 'Zoe Shan',
      title: 'Business Director',
      company: 'Wingfox',
    },
  ],
} as const;
