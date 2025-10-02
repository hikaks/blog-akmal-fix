import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Categories - Times Blog',
  description: 'Browse all categories on Times Blog',
};

export default function CategoryRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}