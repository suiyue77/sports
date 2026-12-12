import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
export default defineConfig({site:'https://my-sports-lab.vercel.app',output:'static',integrations:[mdx()],vite:{plugins:[tailwindcss()]}});
