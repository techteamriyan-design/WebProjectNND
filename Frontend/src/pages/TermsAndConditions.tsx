import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Terms and Conditions</h1>
          <p className="text-lg text-muted-foreground">Page content coming soon...</p>
        </div>
      </section>
      <Footer />
    </main>
  )
}
