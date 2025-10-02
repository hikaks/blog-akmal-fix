import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Category - Times Blog',
  description: 'Browse articles by category on Times Blog',
};

export default function CategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}