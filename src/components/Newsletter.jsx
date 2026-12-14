import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function Newsletter() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    setMessage(`You’re on the list. Our next letter will find you at ${email}.`)
    event.currentTarget.reset()
  }

  return (
    <section className="newsletter">
      <div className="newsletter-inner" data-reveal>
        <div>
          <p className="eyebrow">A note from us</p>
          <h2>Good things take<br />their time.</h2>
          <p>Occasional letters on scent, making, and the art of noticing.</p>
        </div>
        <div className="newsletter-form-wrap">
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" name="email" type="email" placeholder="Your email address" required />
            <button type="submit" aria-label="Subscribe to the newsletter"><ArrowUpRight size={20} /></button>
          </form>
          <small>By subscribing, you agree to receive our occasional notes. Unsubscribe any time.</small>
          {message && <p className="form-success" role="status">{message}</p>}
        </div>
      </div>
    </section>
  )
}
