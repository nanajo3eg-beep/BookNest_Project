const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    price: 12.99,
    category: "Novels",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop",
    description: "A classic novel by F. Scott Fitzgerald set in the Jazz Age, exploring themes of wealth, love, and the American Dream through the mysterious Jay Gatsby."
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    price: 14.50,
    category: "Novels",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop",
    description: "Harper Lee's Pulitzer Prize-winning novel about racial injustice in the American South, told through the eyes of young Scout Finch."
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    price: 10.99,
    category: "Novels",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=300&fit=crop",
    description: "Jane Austen's beloved romantic novel following the spirited Elizabeth Bennet as she navigates love, family, and social expectations."
  },
  {
    id: 4,
    title: "1984",
    price: 11.99,
    category: "Novels",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop",
    description: "George Orwell's dystopian masterpiece about a totalitarian society where Big Brother watches every move and truth is constantly rewritten."
  },
  {
    id: 5,
    title: "Introduction to Physics",
    price: 29.99,
    category: "Educational",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=300&fit=crop",
    description: "A comprehensive introduction to the fundamental concepts of physics, covering mechanics, thermodynamics, and electromagnetism for students."
  },
  {
    id: 6,
    title: "Mathematics for Beginners",
    price: 24.99,
    category: "Educational",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=300&fit=crop",
    description: "An accessible guide to basic mathematics concepts including algebra, geometry, and statistics, perfect for students building a strong foundation."
  },
  {
    id: 7,
    title: "World History: A Short Guide",
    price: 22.50,
    category: "Educational",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    description: "A concise overview of major historical events from ancient civilizations to the modern era, designed for curious learners of all ages."
  },
  {
    id: 8,
    title: "English Grammar Essentials",
    price: 18.99,
    category: "Educational",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop",
    description: "Master the rules of English grammar with clear explanations and practical exercises suitable for learners at every level."
  },
  {
    id: 9,
    title: "Thinking, Fast and Slow",
    price: 16.99,
    category: "Psychology",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    description: "Nobel laureate Daniel Kahneman explores the two systems that drive the way we think — fast intuitive thinking and slow deliberate thinking."
  },
  {
    id: 10,
    title: "The Psychology of Habits",
    price: 15.50,
    category: "Psychology",
    image: "https://images.unsplash.com/photo-1474631245212-32dc3c8310c6?w=400&h=300&fit=crop",
    description: "Understand why we do what we do and learn practical strategies for building good habits and breaking bad ones based on psychological research."
  },
  {
    id: 11,
    title: "Emotional Intelligence",
    price: 17.99,
    category: "Psychology",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=300&fit=crop",
    description: "Discover how understanding and managing your emotions can improve your relationships, career, and overall well-being."
  },
  {
    id: 12,
    title: "The Power of Now",
    price: 13.99,
    category: "Self Development",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop",
    description: "Eckhart Tolle's guide to spiritual enlightenment, teaching readers to live fully in the present moment and find inner peace."
  },
  {
    id: 13,
    title: "Atomic Habits",
    price: 16.50,
    category: "Self Development",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop",
    description: "James Clear's practical guide to building good habits and breaking bad ones through small, incremental changes that deliver remarkable results."
  },
  {
    id: 14,
    title: "How to Win Friends",
    price: 14.99,
    category: "Self Development",
    image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=400&h=300&fit=crop",
    description: "Dale Carnegie's timeless advice on building meaningful relationships, influencing others, and becoming a more effective communicator."
  },
  {
    id: 15,
    title: "The 7 Habits of Effective People",
    price: 15.99,
    category: "Self Development",
    image: "https://images.unsplash.com/photo-1490633874781-1c63cc424610?w=400&h=300&fit=crop",
    description: "Stephen Covey's influential book presenting a principle-centered approach to personal and professional effectiveness."
  },
  {
    id: 16,
    title: "The Little Prince",
    price: 9.99,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=300&fit=crop",
    description: "Antoine de Saint-Exupéry's enchanting tale of a young prince who travels from planet to planet, learning about life, love, and human nature."
  },
  {
    id: 17,
    title: "Fun Science Experiments",
    price: 12.50,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop",
    description: "A colorful collection of safe and exciting science experiments that kids can do at home with everyday materials."
  },
  {
    id: 18,
    title: "Stories for Bedtime",
    price: 11.99,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1529590003495-b2646e2718bf?w=400&h=300&fit=crop",
    description: "A wonderful collection of short, heartwarming stories perfect for reading before sleep, filled with adventure, friendship, and imagination."
  },
  {
    id: 19,
    title: "Animal Encyclopedia for Kids",
    price: 14.99,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?w=400&h=300&fit=crop",
    description: "A beautifully illustrated encyclopedia featuring hundreds of animals from around the world, with fun facts and amazing photographs."
  },
  {
    id: 20,
    title: "Mind Over Matter",
    price: 18.50,
    category: "Psychology",
    image: "https://images.unsplash.com/photo-1476234251651-f353703a034d?w=400&h=300&fit=crop",
    description: "Explore the fascinating connection between mind and body, and learn how mental strength can help overcome life's greatest challenges."
  }
];

export default books;
