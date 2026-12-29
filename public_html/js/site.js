/* Three small helpers. Every page still reads and links correctly without them. */

/* 1. The phone menu closes once a link in it is chosen. */
document.querySelectorAll('.menu a').forEach((link) => {
  link.addEventListener('click', () => link.closest('details').removeAttribute('open'))
})

/* 2. The form on Join us writes a message, then the parent sends it from their own phone. Nothing is stored.
   The number and the email are in the three links inside the form, in public_html/join/index.html. */
const form = document.getElementById('ask-form')
if (form) {
  const result = form.querySelector('.result')
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const value = (name) => form.elements[name].value.trim()
    const message = [
      `Hello Kensington Academy, I am ${value('parent')}. My child is ${value('age')} and would like to join.`,
      value('note'),
      'Which group would that be, on which days, and what does it cost?',
    ].filter(Boolean).join('\n')
    result.querySelector('pre').textContent = message
    const text = encodeURIComponent(message)
    result.querySelectorAll('[data-send]').forEach((link) => {
      const [address] = link.href.split('?')
      link.href = address + (link.dataset.send === 'whatsapp' ? `?text=${text}` : link.dataset.send === 'sms' ? `?body=${text}` : `?subject=${encodeURIComponent('Joining the academy')}&body=${text}`)
    })
    result.hidden = false
    result.scrollIntoView({ block: 'nearest' })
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
