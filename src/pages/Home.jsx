import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ProductGrid from '../components/ProductGrid'
import CategoryCard from '../components/CategoryCard'
import Newsletter from '../components/Newsletter'
import ScrollVideo from '../components/ScrollVideo'
import { categories, products } from '../data/products'
import { videoSequences } from '../data/videoSequences'

export default function Home() {
  const bestsellers = products.filter((product) => product.featured).slice(0, 4)
  const [heroVideo, storyVideo] = videoSequences

  return (
    <>
      <ScrollVideo
        folder={heroVideo.folder}
        totalFrames={heroVideo.totalFrames}
        scrollDuration={heroVideo.scrollDuration}
        background={heroVideo.background}
        ariaLabel={heroVideo.ariaLabel}
        focusX={heroVideo.focusX}
        fit="cover"
        className="hero-scroll-stage"
      >
        <section className="hero hero-video-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow" data-reveal>The art of wearing a memory</p>
            <h1 data-reveal>Some things<br />stay with you.</h1>
            <p className="hero-description" data-reveal>Considered fragrances, composed slowly and made to feel like they’ve always been yours.</p>
            <Link to="/shop" className="button button-dark" data-reveal>Discover the collection <ArrowUpRight size={16} /></Link>
            <div className="hero-footnote"><span>01 / 04</span><span>Compositions for every day, and the ones that matter.</span></div>
          </div>
          <div className="hero-image">
            <div className="hero-image-caption"><span>Forme No. 01</span><span>Extrait de parfum</span></div>
            <a href="#featured" className="hero-scroll" aria-label="Scroll to featured fragrances"><ArrowDown size={16} /></a>
          </div>
        </section>
      </ScrollVideo>

      <section className="featured-section page-section" id="featured">
        <div className="section-topline">
          <SectionHeading eyebrow="The house collection" title="A scent for the senses." copy="Made in small batches. Worn in your own way." />
          <Link to="/shop" className="underlined-link">Explore all fragrances <ArrowUpRight size={15} /></Link>
        </div>
        <ProductGrid products={bestsellers} />
      </section>

      <section className="category-section page-section">
        <div className="category-intro">
          <SectionHeading eyebrow="Find your note" title="Where will scent take you?" />
          <p>Not a type. Not a trend. Simply a place to begin.</p>
        </div>
        <div className="category-grid">{categories.map((category) => <CategoryCard key={category.name} category={category} />)}</div>
      </section>

      <ScrollVideo
        folder={storyVideo.folder}
        totalFrames={storyVideo.totalFrames}
        scrollDuration={storyVideo.scrollDuration}
        background={storyVideo.background}
        ariaLabel={storyVideo.ariaLabel}
        focusX={storyVideo.focusX}
        fit="cover"
        className="story-scroll-stage"
      >
        <section className="story-panel story-video-content">
          <div className="story-image">
            <span className="story-caption">The atelier, Grasse</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow" data-reveal>A slower kind of luxury</p>
            <h2 data-reveal>Made with a little more<br />attention.</h2>
            <p data-reveal>We believe the best fragrances don't announce themselves. They unfold. So we work with independent perfumers, rare ingredients and the patience to get every note just right.</p>
            <Link to="/about" className="underlined-link" data-reveal>A little about us <ArrowUpRight size={15} /></Link>
          </div>
        </section>
      </ScrollVideo>

      <section className="promo-band">
        <div className="promo-copy" data-reveal>
          <p className="eyebrow">A first impression, slowly</p>
          <h2>Meet the collection<br />before you choose.</h2>
          <p>Six fragrances, each with a story. A discovery set for finding the one that feels like yours.</p>
          <Link to="/product/discovery-collection" className="button button-light">Find your fragrance <ArrowUpRight size={16} /></Link>
        </div>
        <div className="promo-image">
          <img src="https://images.unsplash.com/photo-1622618991746-fe6004db3a47?auto=format&fit=crop&w=1100&q=85" alt="A curated selection of amber fragrance bottles" loading="lazy" />
        </div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-mark">“</div>
        <blockquote>“It feels less like wearing a perfume, more like finding a version of yourself you hadn’t met yet.”</blockquote>
        <div className="testimonial-credit"><span>Sample review</span><span>Santal Atelier</span></div>
      </section>
      <Newsletter />
    </>
  )
}
