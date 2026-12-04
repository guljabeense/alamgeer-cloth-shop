import { Link } from 'react-router-dom'
import { Ornament } from '../components/SectionHeading'

export default function NotFound({ title = 'Page not found', message = "The page you're looking for doesn't exist or has moved." }) {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-8xl font-medium text-gold/40">404</p>
      <h1 className="mt-2 font-display text-4xl font-medium">{title}</h1>
      <Ornament className="mt-5" />
      <p className="mt-5 max-w-md text-taupe">{message}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-dark">Back to Home</Link>
        <Link to="/products" className="btn-outline-dark">Browse Products</Link>
      </div>
    </section>
  )
}
