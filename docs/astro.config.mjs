// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://brianpsheridan.com',
  base: '/Sheridan.Aspire.Platform',
  integrations: [
    starlight({
      title: 'Sheridan.Aspire.Platform',
      description: 'The Aspire configuration source for the Sheridan templates, packages and agent skills.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/two4suited/Sheridan.Aspire.Platform' },
      ],
      logo: { src: './src/assets/logo.svg' },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'Guide', slug: 'guide' },
        {
          label: 'Other documentation',
          items: [
            { label: 'Sheridan.Aspire.Pulumi', link: 'https://brianpsheridan.com/Sheridan.Aspire.Pulumi/' },
            { label: 'Sheridan.Templates', link: 'https://brianpsheridan.com/Sheridan.Templates/' },
            { label: 'Sheridan.Typespec.Aspnet', link: 'https://brianpsheridan.com/Sheridan.Typespec.Aspnet/' },
            { label: 'Sheridan.Skills (README)', link: 'https://github.com/two4suited/Sheridan.Skills#readme' },
          ],
        },
      ],
    }),
  ],
});
