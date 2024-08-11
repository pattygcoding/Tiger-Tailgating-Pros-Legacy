import { Gallery } from '@/views/gallery';
import t from '@/config/text.json';

export const metadata = {
  title: t.gallery.title,
  description: t.meta.description,
};

export default function Page() {
  return <Gallery />;
}
