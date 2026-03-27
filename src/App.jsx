import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import TrustSection from './components/sections/TrustSection'
import ProductsSection from './components/sections/ProductsSection'
import CategoriesSection from './components/sections/CategoriesSection'
import BenefitsSection from './components/sections/BenefitsSection'
import FinalCtaSection from './components/sections/FinalCtaSection'
import FloatingWhatsApp from './components/ui/FloatingWhatsApp'
import LeadCaptureModal from './components/ui/LeadCaptureModal'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main>
        <HeroSection />
        <TrustSection />
        <ProductsSection />
        <CategoriesSection />
        <BenefitsSection />
        <FinalCtaSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <LeadCaptureModal />
    </div>
  )
}