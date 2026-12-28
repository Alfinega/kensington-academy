'use client'
import { useState } from 'react'
import { groups, site } from '@/lib/content'

/** Builds a WhatsApp message on the parent's own phone. Nothing about a child is stored by the site. */
export function trialMessage(d: { parent: string; phone: string; age: string; note: string }) {
  const age = Number(d.age)
  const group = groups.find((g) => age >= g.from && age <= g.to)
  return [
    `Hello ${site.name}, I would like to book a trial session.`,
    `Parent: ${d.parent.trim()}`,
    `Phone: ${d.phone.trim()}`,
    `Child’s age: ${age}${group ? ` (${group.name})` : ''}`,
    d.note.trim() && `Note: ${d.note.trim()}`,
  ].filter(Boolean).join('\n')
}

export function TrialForm() {
  const [message, setMessage] = useState('')
  const live = /^\d{10,15}$/.test(site.whatsapp)
  return (
    <form
      className="trial" id="trial-form"
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        const get = (k: string) => String(f.get(k) ?? '')
        setMessage(trialMessage({ parent: get('parent'), phone: get('phone'), age: get('age'), note: get('note') }))
      }}
    >
      <label htmlFor="parent">Your name</label>
      <input id="parent" name="parent" autoComplete="name" required maxLength={80} />
      <label htmlFor="phone">Your phone number</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+ ]{9,18}" title="Numbers, spaces and a plus sign" />
      <label htmlFor="age">Your child’s age</label>
      <select id="age" name="age" required defaultValue="">
        <option value="" disabled>Choose an age</option>
        {Array.from({ length: 15 }, (_, i) => i + 3).map((a) => <option key={a} value={a}>{a}</option>)}
      </select>
      <label htmlFor="note">Anything the coach should know (optional)</label>
      <textarea id="note" name="note" rows={3} maxLength={400} />
      <button className="btn navy">Prepare my message</button>
      <div className="result" role="status" hidden={!message}>
        <strong>{live ? 'Your message is ready. Send it on WhatsApp.' : 'This is a preview, so nothing was sent. The academy would receive this on WhatsApp:'}</strong>
        <pre>{message}</pre>
        {live && <a className="btn" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}>Open WhatsApp</a>}
      </div>
    </form>
  )
}
