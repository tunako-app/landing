import { AppsSection } from './components/apps-section'
import { Footer } from './components/footer'
import { Header } from './components/header'
import { Hero } from './components/hero'
import { InvoicerrSection } from './components/invoicerr-section'
import { LinkedSection } from './components/linked-section'
import { StatusSection } from './components/status-section'

export default function App() {
  return (
    <>
      <a href="#apps" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-control focus:bg-card focus:px-4 focus:py-2 focus:shadow-pop">
        Skip to the apps
      </a>
      <Header />
      <main>
        <Hero />
        <AppsSection />
        <LinkedSection />
        <StatusSection />
        <InvoicerrSection />
      </main>
      <Footer />
    </>
  )
}
