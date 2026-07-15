// Central content store for the AIVY site.
// Edit copy here rather than inside components.

export const nav = {
  logo: 'AIVY',
  links: [
    { label: 'About', href: '#about' },
    { label: 'Ecosystem', href: '#ecosystem' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Experience', href: '#experience' },
    { label: 'Vision', href: '#vision' },
  ],
  cta: 'Explore AIVY',
};

export const hero = {
  eyebrow: 'AIVY',
  title: 'Grow Better Connections',
  subtitle:
    'An intelligent ecosystem that helps people understand, care for, and reconnect with the living world.',
  primaryCta: 'Explore the Ecosystem',
  secondaryCta: 'See How It Works',
};

export const intro = {
  eyebrow: 'A Future We Can Grow Into',
  title: 'Connection Beyond Humans',
  body: 'In 2046, we imagine a future where connection extends beyond humanity and into the living world around us. AIVY transforms our relationship with plants from one-sided care into a responsive, reciprocal connection.',
  statement: 'Nature is not just a place to visit. It is home to all life.',
};

export const about = {
  eyebrow: 'About AIVY',
  title: 'AI, Inspired by Nature',
  intro:
    'AIVY takes its name and its logic from the ivy plant — a species defined by connection.',
  ivyTraits: [
    { title: 'Grows through connection', desc: 'Every new tendril links back to the network that came before it.' },
    { title: 'Adapts to its environment', desc: 'Ivy reads light, moisture, and structure, and responds in real time.' },
    { title: 'Strengthens every surface it touches', desc: 'Its growth reinforces what it grows on, rather than depleting it.' },
    { title: 'Thrives as part of a larger ecosystem', desc: 'No single vine acts alone — the whole system grows together.' },
  ],
  visionTitle: 'The AIVY Vision',
  visionPoints: [
    'Connects people, technology, and nature',
    'Learns and grows with every interaction',
    'Creates intelligent living environments',
    'Builds stronger communities through connected AI',
  ],
  tagline: 'Growing intelligence, naturally.',
};

export const plantConnection = {
  eyebrow: 'Live Demonstration',
  title: 'A Conversation With Your Plants',
  subtitle:
    'AIVY reads soil, light, air, and growth signals, then translates them into language anyone can understand.',
  plant: {
    name: 'Monstera — Living Room',
    species: 'Monstera deliciosa',
    stats: [
      { label: 'Soil Moisture', value: 38, unit: '%', status: 'low' },
      { label: 'Light Exposure', value: 62, unit: '%', status: 'good' },
      { label: 'Temperature', value: 21, unit: '°C', status: 'good' },
      { label: 'Humidity', value: 47, unit: '%', status: 'good' },
      { label: 'Growth Activity', value: 74, unit: '%', status: 'good' },
    ],
    health: 82,
    action: 'Water within the next day and rotate toward the east window.',
  },
  conversation: [
    { from: 'plant', text: "I'm receiving less light than usual. Moving me closer to the window would help." },
    { from: 'user', text: 'Would the kitchen window work?' },
    { from: 'aivy', text: 'Yes. It receives approximately two more hours of indirect sunlight each day.' },
  ],
  quickActions: [
    { label: "I'm thirsty", icon: 'drop' },
    { label: 'I need more light', icon: 'sun' },
    { label: "I'm doing well", icon: 'leaf' },
    { label: 'My soil is too cold', icon: 'thermometer' },
  ],
};

export const ecosystem = {
  eyebrow: 'The Ecosystem',
  title: 'The AIVY Ecosystem',
  subtitle: 'Intelligent products inspired by nature and designed to grow together.',
  items: [
    {
      id: 'sprout',
      name: 'Sprout',
      tag: 'Learn',
      icon: 'sprout',
      desc: 'Personal education companion that helps people learn about plants, ecosystems, and environmental care.',
      detail: 'Sprout turns everyday plant care into ongoing lessons — explaining why a leaf is curling, how root systems drink, and what a neighborhood’s native species need to thrive.',
    },
    {
      id: 'bloom',
      name: 'Bloom',
      tag: 'Wellness',
      icon: 'bloom',
      desc: 'Personal wellness companion that connects human well-being with natural surroundings.',
      detail: 'Bloom reads light, air quality, and weather alongside your routines, suggesting small moments outdoors — a walk, an open window, a few minutes of morning sun.',
    },
    {
      id: 'root',
      name: 'Root',
      tag: 'Home',
      icon: 'root',
      desc: 'The central home intelligence system connecting plants, environmental sensors, energy use, lighting, temperature, and smart devices.',
    },
    {
      id: 'vine',
      name: 'Vine',
      tag: 'Neighborhood',
      icon: 'vine',
      desc: 'A neighborhood communication network that connects residents, shared gardens, local projects, and environmental needs.',
    },
    {
      id: 'canopy',
      name: 'Canopy',
      tag: 'Public Space',
      icon: 'canopy',
      desc: 'A system for smart public parks and community spaces that monitors environmental health and helps public spaces adapt.',
    },
  ],
};

export const rootFeature = {
  id: 'root',
  eyebrow: 'Root',
  title: 'Root — The Intelligent Heart of Every Home',
  body: 'Root connects every AIVY device, environmental sensor, plant, and personal companion into one adaptive home intelligence.',
  features: [
    'Personalized home intelligence',
    'Plant and environmental monitoring',
    'Air-quality tracking',
    'Lighting and temperature awareness',
    'Energy monitoring',
    'Intelligent automation',
    'One connected home ecosystem',
  ],
  rooms: [
    { name: 'Living Room', metric: '4 plants · Health 91%', status: 'good' },
    { name: 'Kitchen', metric: 'Air quality: Excellent', status: 'good' },
    { name: 'Bedroom', metric: 'Humidity slightly low', status: 'warn' },
    { name: 'Studio', metric: 'Energy use: -12% today', status: 'good' },
  ],
};

export const vineFeature = {
  id: 'vine',
  eyebrow: 'Vine',
  title: 'Vine — Where Neighborhoods Connect',
  body: 'Vine links neighbors, shared gardens, and local projects into one responsive community network.',
  features: [
    'Organize neighborhood volunteers',
    'Share environmental alerts',
    'Coordinate community garden care',
    'Connect local residents',
    'Share resources and knowledge',
    'Support local sustainability projects',
  ],
  nodes: [
    { label: 'Community Garden', x: 20, y: 30 },
    { label: 'Willow Street Homes', x: 62, y: 18 },
    { label: 'Resource Share', x: 78, y: 58 },
    { label: 'Maple Park', x: 34, y: 72 },
    { label: 'Volunteer Hub', x: 52, y: 46 },
  ],
};

export const canopyFeature = {
  id: 'canopy',
  eyebrow: 'Canopy',
  title: 'Canopy — Where Communities Grow Together',
  body: 'Canopy extends AIVY into public parks and shared spaces, helping cities respond to the needs of the life within them.',
  features: [
    'Adaptive public parks',
    'Connected neighborhoods',
    'Environmental stewardship',
    'Biodiversity monitoring',
    'Community intelligence',
    'People-centered city decisions',
  ],
  overlayStats: [
    { label: 'Canopy Cover', value: '68%' },
    { label: 'Species Tracked', value: '142' },
    { label: 'Soil Health', value: 'Stable' },
  ],
};

export const howItWorks = {
  eyebrow: 'How AIVY Works',
  title: 'From Signal to Insight',
  steps: [
    { title: 'Signals', desc: 'Plants and environments produce signals.' },
    { title: 'Sensing', desc: 'Living sensors collect environmental information.' },
    { title: 'Interpretation', desc: 'AIVY AI interprets the information.' },
    { title: 'Coordination', desc: 'Root, Vine, and Canopy coordinate a response.' },
    { title: 'Action', desc: 'People and communities receive clear actions and insights.' },
  ],
};

export const growingTogether = {
  eyebrow: 'Growing Together',
  title: 'One Ecosystem. Endless Connections.',
  columns: [
    { title: 'Home', desc: 'Root learns and adapts.' },
    { title: 'Neighborhood', desc: 'Vine connects communities.' },
    { title: 'Public Spaces', desc: 'Canopy responds to environmental needs.' },
    { title: 'Shared Knowledge', desc: 'Every interaction contributes to a healthier future.' },
  ],
  statement: 'Technology does not replace relationships. It strengthens them.',
};

export const dayInLife = {
  eyebrow: 'Experience',
  title: 'Living With AIVY — A Day in 2046',
  moments: [
    {
      time: 'Morning',
      title: 'The home wakes up gently',
      desc: 'Root adjusts the home’s lighting and climate. Bloom recommends a walk based on the weather and environmental conditions.',
    },
    {
      time: 'Afternoon',
      title: 'The neighborhood responds',
      desc: 'Canopy detects dry conditions in the community garden. Vine organizes neighborhood volunteers to help.',
    },
    {
      time: 'Evening',
      title: 'The system winds down',
      desc: 'Root reduces household energy consumption. Canopy updates local biodiversity records.',
    },
  ],
};

export const relationship = {
  eyebrow: 'The Relationship',
  title: 'People, AIVY, and Nature',
  columns: [
    { title: 'People', items: ['Care', 'Learn', 'Participate', 'Protect'] },
    { title: 'AIVY', items: ['Connects', 'Interprets', 'Coordinates', 'Supports'] },
    { title: 'Nature', items: ['Responds', 'Adapts', 'Sustains', 'Thrives'] },
  ],
};

export const futureVision = {
  eyebrow: 'Vision',
  title: 'The Future We Imagine',
  points: [
    'Homes grow alongside the people who live in them.',
    'Communities care for nature together.',
    'Public spaces adapt to the people they serve.',
    'Technology helps us reconnect with the living world.',
  ],
  statement: 'The future grows better connections.',
};

export const finalCta = {
  title: 'Ready to Grow Better Connections?',
  body: 'Explore a future where intelligence does not separate us from nature — it helps us understand it.',
  primaryCta: 'Join the Vision',
  secondaryCta: 'Explore AIVY',
  formLabel: 'Get updates as AIVY grows',
  formPlaceholder: 'you@email.com',
  formButton: 'Notify Me',
};

export const footer = {
  logo: 'AIVY',
  tagline: 'Grow Better Connections',
  links: [
    { label: 'About', href: '#about' },
    { label: 'Ecosystem', href: '#ecosystem' },
    { label: 'Vision', href: '#vision' },
    { label: 'Contact', href: '#contact' },
  ],
  note: 'Designed for a more connected living world.',
};
