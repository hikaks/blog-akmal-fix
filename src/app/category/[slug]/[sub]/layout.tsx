import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Subcategory - Times Blog',
  description: 'Browse articles by subcategory on Times Blog',
};

export default function SubcategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}