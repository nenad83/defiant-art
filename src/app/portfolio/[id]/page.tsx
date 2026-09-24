import { notFound } from 'next/navigation';
import WorkflowPage from '@/components/WorkflowPage';
import { getPortfolioItemById, PORTFOLIO_ITEMS } from '@/data/portfolioData';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({
    id: item.id,
  }));
}

export default async function PortfolioItemPage({ params }: PageProps) {
  const { id } = await params;
  const item = getPortfolioItemById(id);

  if (!item) {
    notFound();
  }

  return <WorkflowPage item={item} />;
}
