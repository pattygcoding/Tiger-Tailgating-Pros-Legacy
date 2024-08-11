import { TailgatePackagese } from '@/views/tailgate-packages';
import t from '@/config/text.json';

export const metadata = {
  title: t.packages.away.select_title,
  description: t.meta.description,
};

export default function Page() {
  return <TailgatePackagese away />;
}
