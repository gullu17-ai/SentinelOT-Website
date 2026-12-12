import { permanentRedirect } from 'next/navigation';

export default function LegacyPage() {
  permanentRedirect('/product/#how-it-works');
}
