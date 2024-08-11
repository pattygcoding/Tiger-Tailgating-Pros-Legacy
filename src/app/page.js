import { Home } from '@/views/home';
import t from '@/config/text.json';

export const metadata = {
  title: { absolute: `${t.home.title} | ${t.meta.title}` },
  description: t.meta.description,
};

export default function Page() {
  return <Home />;
}
