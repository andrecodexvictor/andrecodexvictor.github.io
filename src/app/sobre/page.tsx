import type { Metadata } from 'next';
import OwnershipEssay from '@/components/OwnershipEssay';

export const metadata: Metadata = {
  title: 'Who maintains it next?',
  description:
    'André Victor writes about engineering ownership, documenting decisions and handing over software that others can maintain.',
  alternates: { canonical: '/sobre/' },
};

export default function AboutPage() {
  return <OwnershipEssay />;
}
