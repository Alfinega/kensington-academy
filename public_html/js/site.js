/* Three small helpers. Every page still reads and links correctly without them. */

/* The academy's WhatsApp number: digits only, with the country code, like 256700000000.
   While it is empty, the trial form shows the message and sends nothing. */
const WHATSAPP = ''

/* 1. The phone menu closes once a link in it is chosen. */
document.querySelectorAll('.menu a').forEach((link) => {
  link.addEventListener('click', () => link.closest('details').removeAttribute('open'))
})

/* 2. The trial form writes a WhatsApp message on the parent's own device. Nothing is stored. */
const form = document.getElementById('trial-form')
if (form) {
  const live = /^\d{10,15}$/.test(WHATSAPP)
  const result = form.querySelector('.result')
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const value = (name) => form.elements[name].value.trim()
    const age = form.elements.age
    const message = [
      'Hello Kensington Academy, I would like to book a trial session.',
      `Parent: ${value('parent')}`,
      `Phone: ${value('phone')}`,
      `Child’s age: ${age.value} (${age.selectedOptions[0].dataset.group})`,
      value('note') && `Note: ${value('note')}`,
    ].filter(Boolean).join('\n')
    result.querySelector('pre').textContent = message
    if (live) {
      result.querySelector('strong').textContent = 'Your message is ready. Send it on WhatsApp.'
      const open = result.querySelector('a') || result.appendChild(document.createElement('a'))
      open.className = 'btn'
      open.textContent = 'Open WhatsApp'
      open.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
    }
    result.hidden = false
  })
}

/* 3. A video loads from YouTube only after a tap, which also saves a parent's data. */
let playing = null
document.querySelectorAll('[data-video]').forEach((button) => {
  button.addEventListener('click', () => {
    if (playing) {
      playing.frame.remove()
      playing.button.hidden = false
    }
    const frame = document.createElement('iframe')
    frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`
    frame.title = button.dataset.title
    frame.allow = 'autoplay; encrypted-media; fullscreen'
    frame.allowFullscreen = true
    button.hidden = true
    button.after(frame)
    frame.focus()
    playing = { frame, button }
  })
})
