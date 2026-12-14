import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy"><p className="eyebrow">The Maison</p><h1>For the things<br />you can’t quite name.</h1><p>We make fragrance for the small moments that become the ones we keep.</p></div>
        <div className="about-hero-image"><img src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1400&q=85" alt="Botanical ingredients growing in a sunlit garden" /></div>
      </section>
      <section className="about-manifesto">
        <p className="eyebrow">Our point of view</p>
        <h2>Fragrance isn’t decoration.<br />It’s a way of being present.</h2>
        <p>Maison Olfactive began with a simple thought: what if perfume could feel less like a statement, and more like a private language? One made from memory, material and a little imagination.</p>
      </section>
      <section className="craft-section">
        <div className="craft-image"><img src="https://images.unsplash.com/photo-1458538977777-0549b2370168?auto=format&fit=crop&w=1200&q=85" alt="A delicate perfume bottle in soft light" loading="lazy" /></div>
        <div className="craft-copy"><p className="eyebrow">Made slowly, by design</p><h2>Good ingredients.<br />A lighter hand.</h2><p>Our fragrances are developed with independent perfumers in Grasse, then made in considered batches. We choose beautiful raw materials, give each composition room to breathe, and never add a note just to make it louder.</p><p>Each bottle is assembled and wrapped with care. It’s a small thing. We think the small things are the point.</p><Link to="/shop" className="underlined-link">Explore the collection <ArrowUpRight size={15} /></Link></div>
      </section>
      <section className="values-strip"><div><span>01</span><h3>Considered composition</h3><p>Each note earns its place.</p></div><div><span>02</span><h3>Small-batch making</h3><p>Never more than we need.</p></div><div><span>03</span><h3>Made to be worn</h3><p>For your life, not a shelf.</p></div></section>
    </div>
  )
}
