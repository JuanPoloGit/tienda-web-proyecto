import { useCallback, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ProductModal } from './components/product/ProductModal'
import { Catalog } from './components/sections/Catalog'
import { Faq } from './components/sections/Faq'
import { Hero } from './components/sections/Hero'
import { HowItWorks } from './components/sections/HowItWorks'
import { ReservationSection } from './components/sections/ReservationSection'
import { TrustBar } from './components/sections/TrustBar'
import { products } from './data/products'
import type { Product } from './types'

const App = () => {
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id ?? '')

  const handleReserve = useCallback((product: Product) => {
    setSelectedProductId(product.id)
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div className="min-h-dvh bg-white">
      <Header />

      <main>
        <Hero />
        <TrustBar />
        <Catalog onOpenDetail={setDetailProduct} onReserve={handleReserve} />
        <HowItWorks />
        <ReservationSection
          selectedProductId={selectedProductId}
          onProductChange={setSelectedProductId}
        />
        <Faq />
      </main>

      <Footer />

      <ProductModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onReserve={handleReserve}
      />
    </div>
  )
}

export default App
