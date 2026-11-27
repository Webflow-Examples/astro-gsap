import { defineConfig, fontProviders } from 'astro/config';
import purgeCSSPlugin from '@fullhuman/postcss-purgecss';
const isProduction = process.env.NODE_ENV === 'production';

export default defineConfig({
  prefetch: true,
  fonts: [
    {
      name: "Playfair Display",
      cssVariable: "--headings",
      provider: fontProviders.google(),
      weights: [300, 400],
      styles: ['normal', 'italic'],
    },
    {
      name: "Inter",
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal'],
      cssVariable: "--body-font",
    }
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          silenceDeprecations: ['import']
        }
      },
      postcss: {
        plugins: isProduction ? [
          purgeCSSPlugin({
            content: ['./src/**/*.astro']
          })
        ] : []
      }
    }
  }
});