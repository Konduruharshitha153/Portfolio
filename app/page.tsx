import { notFound } from 'next/navigation'
import PortfolioHome from '../components/portfolio-home'
import { cms } from '../lib/cms'

export default async function Home() {
  const entry = await cms.getEntry('profile', 'harshitha')

  if (!entry || entry.data.status !== 'published') {
    notFound()
  }

  return <PortfolioHome profile={entry.data} />
}
