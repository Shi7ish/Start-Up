// All the words and clinic details live here. Edit this file to reuse the site.
// (Also update the <title> and description in client/index.html.)
export const clinic = {
  name: 'Mangal Dental Clinic',
  shortName: 'Mangal Dental Clinic',
  tagline: 'Family Dental Care',
  phoneDisplay: '099600 60163',
  phoneLink: '09960060163',
  whatsapp: '919960060163',
  address: 'V88H+8VQ, Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar',
  landmark: 'Located in Dashmesh Nagar, New Usmanpura — open 7 days a week, including late evenings.',
  mapEmbedUrl: '', // Google Maps > Share > Embed a map > the src="..." link only
  heroImage: '',   // put a photo in client/public and write e.g. '/clinic.jpg'

  // Hours in India time, 24-hour clock. Days: 0 = Sunday ... 6 = Saturday.
  openDays: [0, 1, 2, 3, 4, 5, 6],
  opensAt: 9,
  closesAt: 22.5,
  hours: [
    { day: 'Mon–Wed, Fri–Sun', time: '9:00 AM – 10:30 PM' },
    { day: 'Thursday', time: '9:00 AM – 11:30 PM' },
  ],

  hero: {
    title: 'Reliable, Extended-Hours Dental Care in New Usmanpura',
    subtitle: 'Tell us what hurts. We will explain what we see before we start anything.',
  },

  concerns: [
    { label: 'Toothache', service: 'Root Canal Treatment' },
    { label: 'Missing tooth', service: 'Dental Implants' },
    { label: 'Crooked teeth', service: 'Braces & Aligners' },
    { label: 'Stains or tartar', service: 'Teeth Whitening & Cleaning' },
    { label: 'Broken tooth', service: 'Crowns & Bridges' },
    { label: "My child's teeth", service: 'Pediatric Dentistry' },
  ],

  services: [
    { icon: 'implant', title: 'Dental Implants', when: 'A gap where a tooth used to be', text: 'A fixed replacement anchored in the jaw, so you can chew and smile without a removable plate.' },
    { icon: 'root', title: 'Root Canal Treatment', when: 'Pain that keeps you up', text: 'We clean out the infection inside the tooth and seal it, so you can usually keep your own tooth.' },
    { icon: 'sparkle', title: 'Teeth Whitening & Cleaning', when: 'Stains, tartar or bleeding gums', text: 'Scaling and polishing first. Whitening if it suits your teeth.' },
    { icon: 'braces', title: 'Braces & Aligners', when: 'Crowded or spaced teeth', text: 'We go through braces and clear aligners with you, including time and cost.' },
    { icon: 'crown', title: 'Crowns & Bridges', when: 'A cracked or worn tooth', text: 'A cap to protect a weak tooth, or a bridge to fill a gap.' },
    { icon: 'child', title: 'Pediatric Dentistry', when: 'Little ones and first visits', text: 'Unhurried appointments, so children get used to the chair at their own pace.' },
  ],

  // Confirm these with the dentist before publishing.
  promises: [
    { title: 'Experienced dentists', text: 'You get a clear explanation and your options before treatment.' },
    { title: 'Sterilized equipment', text: 'Instruments are sterilized between patients.' },
    { title: 'Gentle procedures', text: 'Nervous? Say so. We go slowly and pause when you ask.' },
    { title: 'Easy to reach', text: 'Conveniently located in Dashmesh Nagar, New Usmanpura with late evening hours all week.' },
  ],

  // SAMPLES. Replace with real reviews (with permission), then set sampleReviews to false.
  sampleReviews: true,
  reviews: [
    { name: 'Patient name', text: 'A real review about implant treatment will appear here.' },
    { name: 'Patient name', text: 'A real review about a root canal visit will appear here.' },
    { name: 'Patient name', text: "A real review about a child's visit will appear here." },
  ],
};

export const whatsappUrl = (message = 'Hello, I would like to book a dental appointment.') =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
