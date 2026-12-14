import { useState } from 'react'
import { ArrowUpRight, Instagram } from 'lucide-react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <div className="contact-page">
      <div className="contact-intro"><p className="eyebrow">We’re listening</p><h1>Every good thing<br />starts with a note.</h1><p>Questions about a fragrance, an order, or just curious? We’d love to hear from you.</p></div>
      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row"><label>Your name<input name="name" type="text" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
          <label>What can we help with?
            <select name="subject" defaultValue="" required><option value="" disabled>Choose a subject</option><option>Fragrance advice</option><option>An existing order</option><option>Something else</option></select>
          </label>
          <label>Your message<textarea name="message" rows="5" required minLength="10" /></label>
          <button className="button button-dark" type="submit">{sent ? 'Message sent' : 'Send your note'} <ArrowUpRight size={16} /></button>
          {sent && <p className="form-success" role="status">Thank you. We’ll be in touch within two working days.</p>}
        </form>
        <aside className="contact-aside">
          <div><h2>A real person, soon.</h2><p>Monday to Friday<br />9:00 – 17:00 CET</p></div>
          <div><h2>Write us directly</h2><a href="mailto:bonjour@maisonolfactive.com">bonjour@maisonolfactive.com</a></div>
          <div><h2>Follow the notes</h2><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <Instagram size={15} /></a></div>
        </aside>
      </div>
    </div>
  )
}
