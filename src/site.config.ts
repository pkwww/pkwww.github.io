export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  name: 'Your Name',
  handle: 'pkwww',
  role: 'Researcher & Software Engineer',
  bio: 'Exploring mathematics, systems, and thoughtful software. This is a placeholder bio — update your story, focus areas, and links in src/site.config.ts.',
  location: 'Earth',
  email: 'hello@example.com',
  url: 'https://pkwww.github.io',
  description: 'Personal website and writing on mathematics, engineering, and ideas.',
  links: [
    { label: 'GitHub', href: 'https://github.com/pkwww', external: true },
    { label: 'X / Twitter', href: 'https://x.com/yourhandle', external: true },
    { label: 'Scholar', href: 'https://scholar.google.com', external: true },
    { label: 'Email', href: 'mailto:hello@example.com', external: false },
  ] satisfies SocialLink[],
} as const;
