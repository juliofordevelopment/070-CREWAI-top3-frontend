import Head from 'next/head'
import Layout from '../components/layout'
import FeatureRequestList from '../components/feature-request-list'

export default function Home() {
  return (
    <div>
      <Head>
        <title>AI Code Generation Crew</title>
        <meta name="description" content="CrewAI Code Generation App" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <FeatureRequestList />
      </Layout>
    </div>
  )
}
