import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import TrustSection from './components/sections/TrustSection'
import ProductsSection from './components/sections/ProductsSection'
import CategoriesSection from './components/sections/CategoriesSection'
import FinalCtaSection from './components/sections/FinalCtaSection'
import FloatingWhatsApp from './components/ui/FloatingWhatsApp'
import LeadCaptureModal from './components/ui/LeadCaptureModal'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <ProductsSection />
        <TrustSection />
        <CategoriesSection />
        <FinalCtaSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <LeadCaptureModal />
    </div>
  )
}
