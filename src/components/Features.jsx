import { Gem, Layers, Store } from 'lucide-react'

const FEATURES = [
  { Icon: Gem, title: 'Quality Clothing', text: 'Carefully chosen fabrics and finishes.' },
  { Icon: Layers, title: 'Stylish Collections', text: 'Outfits for every occasion and season.' },
  { Icon: Store, title: 'Visit Us In Store', text: 'NLI Market, Gilgit, Gilgit-Baltistan.' },
]

export default function Features() {
  return (
    <section className="container-x pt-8 pb-4 sm:pt-12">
      <div className="grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-3">
        {FEATURES.map(({ Icon, title, text }) => (
          <div key={title} className="group flex items-center gap-4 bg-ivory px-6 py-6 transition-colors hover:bg-beige sm:flex-col sm:text-center lg:flex-row lg:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-white">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-0.5 text-sm text-taupe">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
