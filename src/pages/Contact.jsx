import React, { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <main className="simple-page contact-page">
      <p className="page-kicker">We are here to help</p>
      <h1>Contact FoodBaz</h1>
      <p>
        Order support, catering inquiries, and table reservations are welcome every day from 10:00
        AM to 2:00 AM.
      </p>

      <div className="contact-details">
        <p>
          <strong>Address:</strong> 12 Tahrir Square, Downtown Cairo
        </p>
        <p>
          <strong>Phone:</strong> <a href="tel:+201012345678">+20 101 234 5678</a>
        </p>
        <p>
          <strong>Email:</strong> <a href="mailto:support@foodbaz.eg">support@foodbaz.eg</a>
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Send us a message</h2>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          aria-label="Your name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email"
          aria-label="Your email"
          required
        />
        <textarea
          rows="4"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="How can we help?"
          aria-label="Your message"
          required
        />
        <button type="submit" className="btn1">
          Send Message
        </button>
        {submitted && (
          <p className="contact-status" role="status">
            Thanks for reaching out! Our Cairo support team will reply shortly.
          </p>
        )}
      </form>
    </main>
  )
}
