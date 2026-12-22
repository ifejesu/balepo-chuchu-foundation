import { site } from './site'

export type PageMeta = { title: string; description: string; noindex?: boolean }

export const pages: Record<string, PageMeta> = {
  '/': {
    title: `${site.name} | Every Mind Matters`,
    description:
      'A Nigerian foundation building healthier minds, empowering young people and creating meaningful change through compassion, community and storytelling.',
  },
  '/about': {
    title: `About Us | ${site.name}`,
    description:
      'Who we are, what guides us and the change we are working towards: a world where no individual feels invisible, unheard or unsupported.',
  },
  '/get-involved': {
    title: `Get Involved & Contact | ${site.name}`,
    description:
      'Volunteer, partner, sponsor, collaborate or start a conversation with the Balepo Chuchu Foundation.',
  },
}

export const notFound: PageMeta = {
  title: `Page not found | ${site.name}`,
  description: site.description,
  noindex: true,
}

export const metaFor = (path: string) => pages[path.replace(/\/+$/, '') || '/'] ?? notFound
