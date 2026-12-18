// Product catalogue. Everything marked `demo: true` is SAMPLE content with
// stock photography. Replace it with the shop's real inventory and photos.
// Demo prices are illustrative only. Real products: set `price` only to the owner's
// confirmed price (e.g. '₹1,499'), or null to show "Ask in store".

export const categories = [
  {
    id: 'eyeglasses',
    name: 'Eyeglasses',
    blurb: 'Everyday spectacles for work, study and screens.',
    image: '/images/cat-eyeglasses.webp',
    alt: 'Man wearing thin dark-rimmed eyeglasses against a light background',
    position: '50% 30%',
  },
  {
    id: 'sunglasses',
    name: 'Sunglasses',
    blurb: 'Shades for Lucknow summers and everything after.',
    image: '/images/cat-sunglasses.webp',
    alt: 'Cat-eye sunglasses with gradient lenses on a pale surface',
    position: '50% 55%',
  },
  {
    id: 'frames',
    name: 'Optical Frames',
    blurb: 'Frames to pair with your prescription lenses.',
    image: '/images/cat-frames.webp',
    alt: 'Mint and clear acetate frames resting on a glass display shelf',
    position: '40% 50%',
  },
  {
    id: 'contacts',
    name: 'Contact Lenses',
    blurb: 'Ask us about the lenses and care products we stock.',
    image: '/images/cat-contacts.webp',
    alt: 'Open contact lens case with a lens on a soft blue background',
    position: '50% 35%',
  },
]

const demo = { demo: true, brand: null, price: null }

export const products = [
  {
    ...demo,
    id: 'tortoise-browline',
    price: '₹2,299', // demo price
    name: 'Tortoise Browline',
    category: 'eyeglasses',
    image: '/images/p-tortoise-browline.webp',
    alt: 'Tortoiseshell browline eyeglasses with a metal lower rim, resting on a white book',
    details: 'Browline shape with a tortoiseshell top bar and slim metal rim.',
  },
  {
    ...demo,
    id: 'slim-metal',
    price: '₹1,999', // demo price
    name: 'Slim Metal Rectangle',
    category: 'eyeglasses',
    image: '/images/p-slim-metal.webp',
    alt: 'Thin gold and silver metal eyeglasses casting shadows on a blush background',
    details: 'Light, thin metal frame with a slim rectangular lens shape.',
  },
  {
    ...demo,
    id: 'black-round',
    price: '₹1,299', // demo price
    name: 'Soft Square, Black',
    category: 'frames',
    image: '/images/p-black-round.webp',
    alt: 'Black rounded-square optical frame on a blue background',
    details: 'Rounded-square acetate frame in solid black.',
  },
  {
    ...demo,
    id: 'wire-round',
    price: '₹1,499', // demo price
    name: 'Fine Wire Round',
    category: 'frames',
    image: '/images/p-wire-round.webp',
    alt: 'Thin silver wire round frames casting shadows on a white surface',
    details: 'Lightweight thin-wire round frame in a silver finish.',
  },
  {
    ...demo,
    id: 'pink-wire',
    price: '₹999', // demo price
    name: 'Double Bridge Wire',
    category: 'frames',
    image: '/images/p-pink-wire.webp',
    alt: 'Thin metal double-bridge frame on a bright pink background',
    details: 'Rounded wire frame with a double bridge.',
  },
  {
    ...demo,
    id: 'gold-round-sun',
    price: '₹2,499', // demo price
    name: 'Gold Round Sun',
    category: 'sunglasses',
    image: '/images/p-gold-round-sun.webp',
    alt: 'Round gold-rimmed sunglasses with dark green lenses on white marble',
    details: 'Round metal sunglasses with dark tinted lenses.',
  },
  {
    ...demo,
    id: 'clear-sun',
    price: '₹1,799', // demo price
    name: 'Crystal Round Sun',
    category: 'sunglasses',
    image: '/images/p-clear-sun.webp',
    alt: 'Clear-framed sunglasses with amber lenses on a boat deck by the sea',
    details: 'Transparent frame with warm-tinted lenses.',
  },
  {
    ...demo,
    id: 'clubmaster-sun',
    price: '₹1,599', // demo price
    name: 'Half-Rim Sun',
    category: 'sunglasses',
    image: '/images/p-clubmaster-sun.webp',
    alt: 'Black half-rim sunglasses with gradient lenses on a white background',
    details: 'Half-rim frame with gradient lenses.',
  },
  {
    ...demo,
    id: 'blush-round-sun',
    price: '₹1,399', // demo price
    name: 'Blush Round Sun',
    category: 'sunglasses',
    image: '/images/p-blush-round-sun.webp',
    alt: 'Blush-pink round sunglasses beside a yellow case on a peach surface',
    details: 'Round sunglasses in a soft blush tone.',
  },
]
