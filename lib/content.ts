/**
 * Everything the site says lives in this file, so the academy's real details
 * can be dropped in without touching the design.
 *
 * `sample: true` marks a stand-in that the academy has to confirm or replace.
 * It draws a small "Sample" tag on the page. `npm run launch-check` lists every
 * stand-in still left and fails until there are none.
 */

export const site = {
  /** True while this is a design to show. Adds the strip at the top and keeps search engines out. */
  preview: true,
  name: 'Kensington Academy',
  kind: 'Football academy',
  /** From the academy's own posts. */
  line: 'Together we grow',
  area: 'Kisaasi Kyanja Road, Kampala',
  /** Digits only, with the country code. While empty, no form or button sends anything. */
  whatsapp: '',
  phone: '',
  email: '',
  socials: [{ name: 'X', href: 'https://x.com/kensingtonfoot2' }],
}

export type Group = {
  slug: string
  name: string
  from: number
  to: number
  focus: string
  learns: string[]
  days: string
  time: string
}

/** The age range, 3 to 17, is the academy's own. The split into groups, days and times are stand-ins. */
export const groupsAreSample = true
export const groups: Group[] = [
  { slug: 'under-6', name: 'Under 6', from: 3, to: 5, focus: 'Falling in love with the ball',
    learns: ['Running, stopping and turning', 'One ball each, all session', 'Sharing and taking turns'],
    days: 'Saturday', time: '9:00 to 9:45 am' },
  { slug: 'under-9', name: 'Under 9', from: 6, to: 8, focus: 'Dribbling with both feet',
    learns: ['Close control in small spaces', 'Beating a player one against one', 'Three-a-side games'],
    days: 'Wednesday and Saturday', time: '4:30 to 5:30 pm, 9:00 to 10:15 am' },
  { slug: 'under-12', name: 'Under 12', from: 9, to: 11, focus: 'Passing and finding space',
    learns: ['Passing on the move', 'Looking up before the ball arrives', 'Seven-a-side games'],
    days: 'Tuesday, Thursday and Saturday', time: '4:30 to 6:00 pm, 10:15 to 11:45 am' },
  { slug: 'under-15', name: 'Under 15', from: 12, to: 14, focus: 'Playing as a team',
    learns: ['Pressing and covering together', 'Playing out from the back', 'Nine and eleven-a-side games'],
    days: 'Tuesday, Thursday and Saturday', time: '4:30 to 6:15 pm, 10:15 am to 12:00 pm' },
  { slug: 'under-18', name: 'Under 18', from: 15, to: 17, focus: 'Getting ready for the next step',
    learns: ['Position-specific training', 'Strength, rest and recovery', 'Reading a match on video'],
    days: 'Monday, Wednesday, Friday and Saturday', time: '4:30 to 6:30 pm, 2:00 to 4:00 pm' },
]

/** The three promises are the academy's own words. The sentence under each is ours. */
export const promises = [
  { title: 'Developing talent', text: 'Every session has a ball for every child and a coach who knows their name.' },
  { title: 'Building character', text: 'Players learn to turn up on time, look after their kit and look after each other.' },
  { title: 'Creating opportunities', text: 'Tournaments at home and abroad put young players on a bigger pitch.' },
]
export const promisesAreSample = true
/** Whether trials run this way is for the academy to confirm. */
export const joinIsSample = true
/** News is written from the academy’s public posts. Set to false once the academy has read and approved it. */
export const newsIsDraft = true

export type Post = {
  slug: string
  date: string
  dateText: string
  title: string
  intro: string
  body: string[]
  art: Art
  sample?: boolean
}

export type Art = 'bus' | 'boots' | 'pitch' | 'whistle' | 'bibs' | 'goal'

/** The first two are drawn from the academy's own public posts. The third shows how a parent notice looks. */
export const posts: Post[] = [
  { slug: 'chipukizi-cup-2026', date: '2026-12-17', dateText: '17 December 2026', art: 'bus',
    title: 'Home from the Chipukizi Cup in Kenya',
    intro: 'Our players are back in Uganda after the East Africa Chipukizi Cup.',
    body: [
      'Our team travelled to Kenya for the East Africa Chipukizi Cup 2026 and is now safely home in Kampala.',
      'For the players it meant opening ceremonies, hard matches against talented teams, and new friendships on and off the pitch. They represented Uganda, and every match taught them something.',
      'Thank you to the players, coaches, parents and supporters who made the trip possible.',
    ] },
  { slug: 'antwerp-coaches', date: '2026-11-29', dateText: '29 November 2026', art: 'whistle',
    title: 'Meeting the coaches of Maluka Football Antwerp',
    intro: 'Coaches from Antwerp and Kampala, talking about the same game.',
    body: [
      'It was a pleasure to meet the coaches of Maluka Football Antwerp. We found a group of people with the same love for the game as ours.',
    ] },
  { slug: 'new-term', date: '2027-01-01', dateText: 'Date to be set', art: 'bibs', sample: true,
    title: 'First training of the new year',
    intro: 'A stand-in notice that shows where term dates will go.',
    body: ['The academy will give its first training date for 2027, the kit to bring and the time to arrive.'] },
]

export type Trip = { name: string; when: string; where: string; text: string; sample?: boolean; result?: string }
export const trips: Trip[] = [
  { name: 'East Africa Chipukizi Cup', when: 'December 2026', where: 'Kenya',
    text: 'Our players took on talented teams and represented Uganda.',
    result: 'Results and age groups to come from the academy' },
  { name: 'Your next tournament', when: 'Date to be set', where: 'Place to be set', sample: true,
    text: 'Each trip gets its own card, with the squad’s age group, travel dates and what parents need to sign.' },
]

export const coaches = [
  { role: 'Head coach', text: 'Name, coaching badge and a sentence on how they teach.' },
  { role: 'Youngest players', text: 'Name, experience with small children and first aid training.' },
  { role: 'Goalkeepers', text: 'Name and playing background.' },
  { role: 'Child safety lead', text: 'Name and a number that parents can call.' },
]

export const steps = [
  { title: 'Send your child’s age', text: 'Fill in the short form. It asks for nothing you would not tell a coach at the gate.' },
  { title: 'Come to a trial session', text: 'Your child trains with their own age group while you watch.' },
  { title: 'Get a place and a kit', text: 'If it suits you both, the academy confirms the group, the fee and the kit size.' },
]

export const bring = ['Boots or trainers', 'Shin pads and long socks', 'A full bottle of water', 'A light jumper for the end of the day']

export const faqs: { q: string; a: string; sample?: boolean }[] = [
  { q: 'What ages do you take?', a: 'Boys and girls from 3 to 17 years old.' },
  { q: 'Does my child need experience?', a: 'No. Groups are made by age first, and coaches adjust the drills to each player.', sample: true },
  { q: 'What does it cost?', a: 'The academy’s fees will go here, with what they include and how to pay.', sample: true },
  { q: 'What happens when it rains?', a: 'The training notice at the top of the For parents page changes, and a message goes out to parents.', sample: true },
  { q: 'Can I stay and watch?', a: 'Yes. Parents are welcome on the side of the pitch.', sample: true },
]

export const safety = [
  { title: 'Checked adults', text: 'Every coach and helper is known to the academy, checked and trained in child safety before they work with players.' },
  { title: 'Two adults, always', text: 'No child is alone with one adult, at training, on the bus or on a tournament trip.' },
  { title: 'Photos by permission', text: 'We ask each family before we use a child’s picture. We never print a child’s full name beside it.' },
  { title: 'Someone to tell', text: 'A named child safety lead takes every worry seriously, from a player or a parent.' },
]

export const gallery: { art: Art; title: string; text: string }[] = [
  { art: 'goal', title: 'Saturday training', text: 'A wide picture of the whole pitch, taken from behind the goal' },
  { art: 'boots', title: 'Small details', text: 'Boots, hands, a ball at someone’s feet' },
  { art: 'bus', title: 'On the road', text: 'The bus, the border, the first look at the stadium' },
  { art: 'bibs', title: 'Match day', text: 'Kit laid out before the players arrive' },
  { art: 'whistle', title: 'Coaches at work', text: 'A coach talking, with players seen from behind' },
  { art: 'pitch', title: 'Home ground', text: 'The pitch from above or from the gate, so parents know the place' },
]

export const nav = [
  { href: '/academy/', label: 'The academy' },
  { href: '/training/', label: 'Training' },
  { href: '/tournaments/', label: 'Tournaments' },
  { href: '/news/', label: 'News' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/parents/', label: 'For parents' },
  { href: '/contact/', label: 'Contact' },
]
