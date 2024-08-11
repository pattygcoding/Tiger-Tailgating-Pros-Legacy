import { About } from '@/views/about';
import t from '@/config/text.json';

export const metadata = {
  title: t.about.title,
  description: t.meta.description,
};

export default function Page() {
  return <About />;
}
