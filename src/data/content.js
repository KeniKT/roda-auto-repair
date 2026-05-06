import heroImg from '../assets/hero.png'
import img1 from '../assets/image.jpg'
import img2 from '../assets/image1.jpg'
import img3 from '../assets/image2.jpg'
import img4 from '../assets/image3.jpg'
import img5 from '../assets/image4.jpg'
import img6 from '../assets/image5.jpg'
import img7 from '../assets/image6.jpg'
import img8 from '../assets/image7.jpg'
import img9 from '../assets/image8.jpg'
import img10 from '../assets/image9.jpg'
import img11 from '../assets/image10.jpg'

export const business = {
  name: 'Auto Repair Center of Oxon Hill',
  shortName: 'ARC Oxon Hill',
  phone: '+1 301-839-9655',
  phoneHref: '+13018399655',
  address: '6216 Livingston Rd, Oxon Hill, MD 20745, United States',
  hoursNote: 'Open today · closes 6 PM',
  hoursFull: 'Mon – Sat: 8:00 AM – 6:00 PM (Call ahead to confirm current hours)',
  rating: '4.6',
  reviewCount: '90+',
  totalContextRating: '4,598 total context rating indicators',
  yearsInBusiness: '31 years',
}

export const heroAsset = heroImg

export const galleryAssets = [
  { id: 1, src: img1, alt: 'Shop bay floor and active diagnostic tooling' },
  { id: 2, src: img2, alt: 'Precision mechanical maintenance work' },
  { id: 3, src: img3, alt: 'Lift inspection and chassis overhaul' },
  { id: 4, src: img4, alt: 'Engine bay tuning and component check' },
]

export const fleetAssets = [
  { id: 5, src: img5, alt: 'Specialized vehicle repair fleet readiness' },
  { id: 6, src: img6, alt: 'Heavy duty brake service bay setup' },
]

export const aboutAssets = [
  { id: 7, src: img7, alt: 'Master mechanic performing diagnostic review' },
  { id: 8, src: img8, alt: 'Transparent customer consultation workspace' },
]

export const serviceAssets = [
  { id: 9, src: img9, alt: 'State inspection alignment bay' },
  { id: 10, src: img10, alt: 'Finished vehicle ready for customer delivery' },
]

export const steps = [
  {
    num: '01',
    title: 'Review',
    description: 'Tell us the symptom, not just the diagnosis—a noise, a light, a pull to one side. We take it from there with honest diagnostics.',
  },
  {
    num: '02',
    title: 'Changes & Estimate',
    description: 'We inspect and call you with a plain-English estimate before any work starts. No surprise fees or padded invoices.',
  },
  {
    num: '03',
    title: 'Approval & Launch',
    description: 'You approve the work order, our skilled mechanics fix it right the first time, and you drive away with a fully sorted car.',
  },
]

export const services = [
  {
    code: 'RO-01',
    title: 'Oil Changes',
    price: 'from $49',
    description: 'Full synthetic or conventional oil change, high-grade fluid top-offs, and a rigorous courtesy check during every visit.',
    features: ['Oil & filter replacement', 'Fluid level calibration', '21-point courtesy check'],
    span: 'lg',
  },
  {
    code: 'RO-02',
    title: 'Repairs & General Maintenance',
    price: 'quote on inspection',
    description: 'Suspension, alternators, starters, and belts—the everyday mechanical work keeping your vehicle running strong for another 100,000 miles.',
    features: ['Suspension & steering', 'Electrical system repair', 'Belts & hoses replacement'],
    span: 'md',
  },
  {
    code: 'RO-03',
    title: 'State Inspections',
    price: '$70',
    description: 'Maryland state safety and emissions inspection performed right the first time so you stay fully compliant and road-safe.',
    features: ['MD safety inspection', 'Emissions testing check', 'Same-day certified results'],
    span: 'md',
  },
  {
    code: 'RO-04',
    title: 'Engine Work',
    price: 'from $89',
    description: 'Check-engine light, rough idle, or complex power loss—we utilize advanced diagnostic scanners to confirm the core issue before servicing.',
    features: ['Deep computer diagnostics', 'Engine code analysis', 'Written repair findings'],
    span: 'lg',
  },
  {
    code: 'RO-05',
    title: 'Tire Services',
    price: 'from $25',
    description: 'Precision rotation, computer balancing, secure patch repairs, and expert new tire fitment for daily drivers and work trucks.',
    features: ['Rotation & balancing', 'Professional flat repair', 'New tire fitment'],
    span: 'md',
  },
  {
    code: 'RO-06',
    title: 'Brake Jobs',
    price: 'quote on inspection',
    description: 'Pads, rotors, and lines thoroughly inspected and replaced by certified technicians who show you the worn parts directly.',
    features: ['Pad & rotor replacement', 'Brake line flushing', 'Complete safety brake check'],
    span: 'lg',
  },
]

export const testimonials = [
  {
    initials: 'ML',
    name: 'Local Customer',
    role: 'Verified Google Review · 5/5',
    quote: 'Love this place helps me out an give a good price',
  },
  {
    initials: 'VC',
    name: 'Verified Client',
    role: 'Verified Google Review · 5/5',
    quote: 'Only been here once the service was good and the people were nice',
  },
  {
    initials: 'PS',
    name: 'Neighborhood Driver',
    role: 'Verified Google Review · 5/5',
    quote: 'Professional staff and highly skilled mechanic',
  },
]

export const values = [
  {
    title: 'Show the part, not just the bill',
    description: 'Over 31 years built on honest diagnostics. If we recommend a repair, we show you the worn component first with zero hidden charges.',
  },
  {
    title: 'Fix it once, fix it right',
    description: 'Our experienced mechanics diagnose with precision up front so you never return for the same underlying issue.',
  },
  {
    title: 'Designed to convert & serve',
    description: 'Clear 3 to 7 business day turnarounds on extensive overhauls, transparent timelines, and absolute respect for your daily schedule.',
  },
]

export const nearbyAreas = [
  'National Harbor', 'Fort Washington', 'Temple Hills', 'Forest Heights', 'Southeast DC', 'Suitland'
]