import t from '@/config/text.json';

export default function manifest() {
  return {
    name: t.meta.title,
    short_name: 'TT Pros',
    description: t.meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: 'https://i.imgur.com/8lDleNM.jpeg',
        sizes: '192x192 512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
