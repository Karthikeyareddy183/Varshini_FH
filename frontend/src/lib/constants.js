// Service types for inquiry form
export const SERVICE_TYPES = [
  { value: 'stay', label: 'Farm Stay' },
  { value: 'event', label: 'Events & Celebrations' },
  { value: 'tour', label: 'Farm Tours & Activities' },
  { value: 'produce', label: 'Organic Produce' },
  { value: 'general', label: 'General Inquiry' },
]

// Inquiry statuses
export const INQUIRY_STATUSES = [
  { value: 'new', label: 'New', color: 'bg-blue-100 text-blue-800' },
  { value: 'contacted', label: 'Contacted', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-green-100 text-green-800' },
  { value: 'closed', label: 'Closed', color: 'bg-gray-100 text-gray-800' },
]

// Gallery categories
export const GALLERY_CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'property', label: 'Property' },
  { value: 'experience', label: 'Experiences' },
]

// Default services data (for initial setup)
export const DEFAULT_SERVICES = [
  {
    slug: 'farm-stays',
    title: 'Farm Stays',
    description:
      'Experience the tranquility of rural life with our luxurious farm stay accommodations. Wake up to birdsong, enjoy farm-fresh breakfasts, and unwind in nature.',
    features: [
      'Comfortable cottages with modern amenities',
      'Farm-fresh breakfast included',
      'Evening bonfire sessions',
      'Nature walks and bird watching',
      'Complimentary WiFi',
    ],
    image: '/images/services/farm-stay.jpg',
  },
  {
    slug: 'events',
    title: 'Events & Celebrations',
    description:
      'Host your special occasions in our picturesque farm setting. From intimate weddings to corporate retreats, we provide the perfect backdrop for memorable events.',
    features: [
      'Scenic outdoor venues',
      'Customizable event packages',
      'Professional catering services',
      'Accommodation for guests',
      'Event planning assistance',
    ],
    image: '/images/services/events.jpg',
  },
  {
    slug: 'farm-tours',
    title: 'Farm Tours & Activities',
    description:
      'Discover the joy of farm life with our guided tours and hands-on activities. Perfect for families, schools, and anyone curious about sustainable agriculture.',
    features: [
      'Guided farm walks',
      'Animal feeding experiences',
      'Organic farming demonstrations',
      'Seasonal harvesting activities',
      'Farm-to-table cooking classes',
    ],
    image: '/images/services/tours.jpg',
  },
  {
    slug: 'organic-produce',
    title: 'Organic Produce',
    description:
      'Take home the freshest organic vegetables, fruits, and farm products. All grown using sustainable practices without harmful chemicals.',
    features: [
      'Seasonal vegetables and fruits',
      'Fresh dairy products',
      'Organic honey and jams',
      'Farm-fresh eggs',
      'Pickup and delivery options',
    ],
    image: '/images/services/produce.jpg',
  },
]

// Contact information
export const CONTACT_INFO = {
  address: '123 Farm Road, Green Valley, Karnataka 560001, India',
  phone: '+91 98765 43210',
  email: 'info@varshinifarmhouse.com',
  hours: 'Mon - Sun: 8:00 AM - 8:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE4LjAiTiA3N8KwMzUnMzYuOCJF!5e0!3m2!1sen!2sin!4v1234567890',
  social: {
    facebook: 'https://facebook.com/varshinifarmhouse',
    instagram: 'https://instagram.com/varshinifarmhouse',
    twitter: 'https://twitter.com/varshinifarm',
  },
}

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Bangalore',
    rating: 5,
    text: "An absolutely magical experience! The farm stay was perfect for our family getaway. The kids loved feeding the animals and we all enjoyed the peaceful atmosphere.",
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    location: 'Mumbai',
    rating: 5,
    text: "We hosted our anniversary celebration here and it couldn't have been more perfect. The team went above and beyond to make our day special.",
  },
  {
    id: 3,
    name: 'Anita Reddy',
    location: 'Hyderabad',
    rating: 5,
    text: 'The organic produce is exceptional! We now order regularly and the quality is consistently excellent. Highly recommend their farm tours too.',
  },
  {
    id: 4,
    name: 'Vikram Patel',
    location: 'Chennai',
    rating: 5,
    text: 'A perfect weekend escape from the city. The cottages are cozy, the food is incredible, and waking up to the sound of birds was truly refreshing.',
  },
  {
    id: 5,
    name: 'Meera Krishnan',
    location: 'Pune',
    rating: 5,
    text: 'We brought our entire team for a corporate retreat and everyone absolutely loved it. The bonfire night and farm tour were the highlights.',
  },
  {
    id: 6,
    name: 'Arun Nair',
    location: 'Kochi',
    rating: 5,
    text: "The farm-to-table dining experience was unlike anything we've had before. Fresh, flavourful, and made with so much love. We'll definitely be back.",
  },
  {
    id: 7,
    name: 'Deepika Joshi',
    location: 'Delhi',
    rating: 5,
    text: 'Our children still talk about their time at the farm. The guided tour was educational and fun. A truly wholesome family experience.',
  },
  {
    id: 8,
    name: 'Suresh Rao',
    location: 'Mysore',
    rating: 5,
    text: 'Celebrated my parents\' golden anniversary here. The setting was beautiful, the staff was warm, and the arrangements were flawless.',
  },
]
