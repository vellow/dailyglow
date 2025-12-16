export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: 'Wellness' | 'Home' | 'Growth' | 'Style';
  author: string;
  date: string;
  imageUrl: string;
  readTime: string;
  featured?: boolean;
}

export const categories = [
  { id: 'wellness', name: 'Wellness', image: '/images/category-wellness.jpg', description: 'Nourish your body & soul' },
  { id: 'home', name: 'Home', image: '/images/category-home.jpg', description: 'Create your sanctuary' },
  { id: 'growth', name: 'Growth', image: '/images/category-growth.jpg', description: 'Evolve every day' },
  { id: 'style', name: 'Style', image: '/images/category-style.jpg', description: 'Express your true self' },
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'Morning Rituals for a Calm Mind',
    excerpt: 'Start your day with intention. Discover simple habits that transform your morning routine into a sanctuary of peace.',
    category: 'Wellness',
    author: 'Sarah Jenkins',
    date: 'Oct 12, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: '2',
    title: 'The Art of Wabi-Sabi in Modern Decor',
    excerpt: 'Embracing imperfection in your home. How to find beauty in the natural, the aged, and the incomplete.',
    category: 'Home',
    author: 'Elena Rossi',
    date: 'Oct 10, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop',
    readTime: '7 min read',
  },
  {
    id: '3',
    title: 'Journaling Prompts for Self-Discovery',
    excerpt: 'Uncover your deepest thoughts and desires with these 10 powerful questions designed to spark personal growth.',
    category: 'Growth',
    author: 'Maya Brooks',
    date: 'Oct 08, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=2070&auto=format&fit=crop',
    readTime: '4 min read',
  },
  {
    id: '4',
    title: 'Sustainable Fashion: A Beginner’s Guide',
    excerpt: 'Building a wardrobe that looks good and does good. Where to start with ethical fashion.',
    category: 'Style',
    author: 'Chloe Chen',
    date: 'Oct 05, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1964&auto=format&fit=crop',
    readTime: '6 min read',
  },
  {
    id: '5',
    title: '5 Plant-Based Recipes for Busy Weeknights',
    excerpt: 'Quick, nutritious, and delicious meals that come together in under 30 minutes.',
    category: 'Wellness',
    author: 'Sarah Jenkins',
    date: 'Oct 01, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop',
    readTime: '8 min read',
  },
  {
    id: '6',
    title: 'Creating a Cozy Reading Nook',
    excerpt: 'Transform that awkward corner into your favorite spot in the house with just a few key elements.',
    category: 'Home',
    author: 'Elena Rossi',
    date: 'Sep 28, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1974&auto=format&fit=crop',
    readTime: '5 min read',
  },
];

export const shopItems = [
  { id: 1, name: 'The Daily Planner', price: '$28.00', image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=2068&auto=format&fit=crop' },
  { id: 2, name: 'Ceramic Matcha Bowl', price: '$34.00', image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=2036&auto=format&fit=crop' },
  { id: 3, name: 'Linen Throw Pillow', price: '$45.00', image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?q=80&w=2000&auto=format&fit=crop' },
];
