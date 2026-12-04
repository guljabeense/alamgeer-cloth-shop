import Hero from '../components/Hero'
import Features from '../components/Features'
import CategorySection from '../components/CategorySection'
import ProductSection from '../components/ProductSection'
import PromoBanner from '../components/PromoBanner'
import ShopShowcase from '../components/ShopShowcase'
import { featuredProducts, newArrivals } from '../data/products'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <CategorySection />
      <ProductSection
        id="featured"
        eyebrow="Handpicked for you"
        title="Featured Products"
        subtitle="Our favourite pieces this season, from classic shalwar kameez to winter essentials."
        products={featuredProducts}
        viewAllTo="/products"
        viewAllLabel="Shop All Products"
        className="bg-beige/50"
      />
      <ProductSection
        id="new-arrivals"
        eyebrow="Just in"
        title="New Arrivals"
        subtitle="Fresh styles recently added to the shop."
        products={newArrivals.slice(0, 4)}
        viewAllTo="/products?new=1"
        viewAllLabel="See All New Arrivals"
      />
      <ShopShowcase />
      <PromoBanner />
    </>
  )
}
