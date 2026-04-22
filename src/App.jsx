import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Steps from './components/Steps'
import ProductPreview from './components/ProductPreview'
import Testimonials from './components/Testimonials'
import Stats from './components/Stats'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <Hero />
      <Features />
      <Steps />
      <ProductPreview />
      <Testimonials />
      <Stats />
      <CTA />
      <Footer />
    </div>
  )
}

export default App