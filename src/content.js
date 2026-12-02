// Grounded in the supplied Triform Wellness website. Booking URLs are unchanged.
export const services = [
  {
    id: 'stretch', name: 'Stretch therapy', tagline: 'A little more freedom.',
    description: 'Assisted stretching with Idris or Moe, tailored to your body.',
    detail: 'Gentle Fascia Stretch Therapy adapted to your needs and comfort.',
    image: '/images/stretch.webp',
    features: ['Flexibility and mobility', 'Everyday stiffness', 'Relaxation and recovery', 'In-home sessions available'],
    cta: 'Book a consultation',
  },
  {
    id: 'osteo', name: 'Osteopathy', tagline: 'Care for the whole you.',
    description: 'Personalized, hands-on care with Roman.',
    detail: 'Osteopathic techniques focused on your movement, comfort, and individual goals.',
    image: '/images/roman.webp',
    features: ['Movement and postural support', 'Muscle tension', 'Recovery support', 'Care for active and older adults'],
    cta: 'Book with Roman',
  },
  {
    id: 'training', name: 'Personal training', tagline: 'Strength for everyday life.',
    description: 'One-on-one coaching built around your goals and experience.',
    detail: 'A personal program, guidance, and encouragement as you progress.',
    image: '/images/training.webp',
    features: ['One-on-one coaching', 'Personalized training', 'Strength and fitness', 'Nutrition guidance'],
    cta: 'Book a consultation',
  },
  {
    id: 'online', name: 'Online coaching', tagline: 'Your goals. Your schedule.',
    description: 'Personalized training in the Trainerize app, from $100/month.',
    detail: 'Choose training on its own or complete coaching with nutrition guidance and ongoing support.',
    features: ['Personalized workouts', 'Trainerize app access', 'Exercise demonstrations', 'Workout tracking'],
    cta: 'Choose your plan',
  },
];

export const team = [
  {
    id: 'idris', name: 'Idris', displayName: 'Coach Idris',
    role: 'Co-founder · Training & stretch therapy',
    credentials: ['Bachelor’s in Kinesiology, U of T', 'Certified Fascia Stretch Therapist', 'Certified Personal Trainer'],
    bio: 'Personalized training and recovery with a focus on mobility, strength, and well-being.',
    image: '/images/idris.jpeg',
  },
  {
    id: 'moe', name: 'Moe', displayName: 'Coach Moe',
    role: 'Co-founder · Training & stretch therapy',
    credentials: ['Certified Personal Trainer', 'Certified Fascia Stretch Therapist', 'DTS Certified Specialist'],
    bio: 'Effective training and tailored recovery, shaped around your goals.',
    image: '/images/moe.jpeg',
  },
  {
    id: 'roman', name: 'Roman', displayName: 'Roman',
    role: 'Osteopathic Manual Practitioner',
    credentials: [],
    approach: ['Hands-on osteopathic techniques', 'Individual movement goals', 'Active and older adults'],
    bio: 'A personal, hands-on approach to movement and everyday comfort.',
    image: '/images/roman.webp',
  },
];

// Full reviews from the existing website. No new testimonials.
export const reviews = [
  {
    author: 'Andeena Wen', name: 'Andeena Wen',
    quote: 'Idris is very knowledgeable about strength training and bodybuilding. He helped me make significant progress during my lower back recovery through a combination of resistance training and stretch therapy. He’s attentive, knowledgeable, and adjusts the training based on how my body is responding.',
    source: 'Google review', rating: 5,
  },
  {
    author: 'Jennifer Poon', name: 'Jennifer Poon',
    quote: 'Coach Idris and Mo are great. Great knowledge of exercise, anatomy and was able to cater my workout place to my specific physical needs and goals. Really nice people, which makes for a very enjoyable workout 🏋️',
    source: 'Google review', rating: 5,
  },
  {
    author: 'Madison Stegmaier', name: 'Madison Stegmaier',
    quote: 'Had a great experience with coach Mo! He was very knowledgeable and his stretch sessions really helped improve my mobility and reduce my pain.',
    source: 'Google review', rating: 5,
  },
];

export const contact = {
  phone: '(416) 474–4887',
  phoneDisplay: '(416) 474–4887',
  tel: 'tel:+14164744887',
  email: 'info@triformwellness.com',
  mailto: 'mailto:info@triformwellness.com',
  location: 'Mississauga, Ontario',
  instagram: 'https://www.instagram.com/triformwellness?srtk=MXJ3MGJoNDN0MXlwdw==',
  instagramLabel: '@triformwellness',
  calendly: 'https://calendly.com/triformwellness/30min',
  jane: 'https://triformwellness.janeapp.com/#/discipline/2/treatment/2',
};

export const plans = [
  {
    id: 'custom', name: 'Custom Programs', price: 100, period: '/month',
    commitment: '3-month commitment',
    features: ['Personalized workout programs', 'Trainerize app access', 'Exercise video demonstrations', 'Workout tracking'],
  },
  {
    id: 'complete', name: 'Complete Online Coaching', price: 200, period: '/month',
    commitment: '3-month commitment',
    features: ['Everything in Custom Programs', 'Personalized nutrition guidance', 'Comprehensive progress tracking', 'Weekly check-ins', 'Ongoing coaching and support', 'Program adjustments'],
  },
];

// Existing Stripe Buy Button setup; this is an intentionally public key.
export const stripePublishableKey = 'pk_live_51RqExWHnnZSRDEBaeMclfEoYN8Hm7adVi1K2uVE0zLEWOmqvfQH54fdtNaSmfQ52ckfAo8Z2ta6SzwR7eL6McqYb00Xen536YU';
export const products = [
  {
    id: 'ivory', name: 'Oversized Ivory T-shirt', price: '$35.00 CAD',
    image: '/images/shirt-ivory.webp',
    buyButtonId: 'buy_btn_1TVyHKHnnZSRDEBaLtsx0T8H',
  },
  {
    id: 'black', name: 'Oversized Black T-shirt', price: '$35.00 CAD',
    image: '/images/shirt-black.webp',
    buyButtonId: 'buy_btn_1TVyKTHnnZSRDEBadHCP6sUq',
  },
];
