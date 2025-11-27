// Mock data for Think Educational Publishing E-commerce

export const grades = [
  { id: 'kg', name: 'KG', label: 'Foundation Level' },
  { id: 'skill-1-5', name: 'Skill 1-5', label: 'Primary Grades' },
  { id: 'skill-6-8', name: 'Skill 6-8', label: 'Middle Grades' },
  { id: 'skill-9-10', name: 'Skill 9-10', label: 'Secondary Grades' }
];

export const subjects = [
  { id: 'english', name: 'English', icon: '✍️' },
  { id: 'mathematics', name: 'Mathematics', icon: '🔢' },
  { id: 'general-studies', name: 'General Studies', icon: '📚' },
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'geography', name: 'Geography', icon: '🌍' },
  { id: 'history', name: 'History', icon: '📜' },
  { id: 'civics', name: 'Civics', icon: '⚖️' },
  { id: 'general-knowledge', name: 'General Knowledge', icon: '💡' }
];

export const products = [
  {
    id: 1,
    title: 'English Mastery Workbook',
    subject: 'english',
    grade: 'skill-1-5',
    price: 299,
    originalPrice: 399,
    description: 'Comprehensive English workbook with activity-based learning and progressive skill development.',
    longDescription: 'Our English Mastery Workbook combines concept-first learning with engaging activities. Students develop reading comprehension, grammar, and creative writing through carefully crafted exercises that build upon each other.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop',
    features: ['Activity-based learning', 'Progressive difficulty', 'Creative exercises', 'Grammar mastery'],
    rating: 4.8,
    reviews: 124,
    inStock: true,
    bestseller: true
  },
  {
    id: 2,
    title: 'Mathematics Logic Builder',
    subject: 'mathematics',
    grade: 'skill-6-8',
    price: 349,
    originalPrice: 449,
    description: 'Logic-based mathematics workbook focusing on problem-solving and real-world applications.',
    longDescription: 'Transform abstract math concepts into tangible understanding. This workbook uses gamified puzzles, 4×4 grids, and progressive challenges to build mathematical intuition and logical thinking.',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=600&fit=crop',
    features: ['Puzzle-based learning', 'Real-world problems', 'Skill trackers', 'Progressive challenges'],
    rating: 4.9,
    reviews: 156,
    inStock: true,
    bestseller: true
  },
  {
    id: 3,
    title: 'Science Explorer Kit',
    subject: 'science',
    grade: 'skill-6-8',
    price: 399,
    originalPrice: 499,
    description: 'Hands-on science workbook with experiments and visual explanations for curious minds.',
    longDescription: 'Ignite scientific curiosity with experiments, visual diagrams, and concept maps. Students learn through discovery, connecting theory with practical applications.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
    features: ['Experiment-based', 'Visual learning', 'Concept mapping', 'Discovery method'],
    rating: 4.7,
    reviews: 98,
    inStock: true,
    bestseller: false
  },
  {
    id: 4,
    title: 'Foundation Skills KG',
    subject: 'general-studies',
    grade: 'kg',
    price: 249,
    originalPrice: 299,
    description: 'Early learning workbook for kindergarten with colorful activities and foundational concepts.',
    longDescription: 'Designed for young learners, this workbook introduces letters, numbers, shapes, and basic concepts through playful activities that develop fine motor skills and cognitive abilities.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop',
    features: ['Age-appropriate', 'Colorful activities', 'Motor skill development', 'Parent guidance included'],
    rating: 4.9,
    reviews: 203,
    inStock: true,
    bestseller: true
  },
  {
    id: 5,
    title: 'History Through Stories',
    subject: 'history',
    grade: 'skill-9-10',
    price: 329,
    originalPrice: 429,
    description: 'Engaging history workbook that brings the past to life through narratives and timelines.',
    longDescription: 'History becomes memorable when told as stories. This workbook uses narrative techniques, visual timelines, and critical thinking questions to help students understand historical events and their significance.',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop',
    features: ['Story-based learning', 'Visual timelines', 'Critical thinking', 'Context-rich content'],
    rating: 4.6,
    reviews: 87,
    inStock: true,
    bestseller: false
  },
  {
    id: 6,
    title: 'Geography World Explorer',
    subject: 'geography',
    grade: 'skill-6-8',
    price: 319,
    originalPrice: 399,
    description: 'Interactive geography workbook with maps, activities, and global awareness lessons.',
    longDescription: 'Explore the world from your desk. With detailed maps, cultural insights, and environmental awareness activities, students develop a global perspective and spatial understanding.',
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&h=600&fit=crop',
    features: ['Interactive maps', 'Cultural insights', 'Environmental focus', 'Activity-based'],
    rating: 4.7,
    reviews: 112,
    inStock: true,
    bestseller: false
  },
  {
    id: 7,
    title: 'English Advanced Writing',
    subject: 'english',
    grade: 'skill-9-10',
    price: 349,
    originalPrice: 449,
    description: 'Advanced English workbook focusing on essay writing, literature analysis, and communication skills.',
    longDescription: 'Master advanced English with structured writing exercises, literary analysis techniques, and communication strategies. Perfect for students preparing for competitive exams.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop',
    features: ['Essay writing', 'Literature analysis', 'Communication skills', 'Exam preparation'],
    rating: 4.8,
    reviews: 145,
    inStock: true,
    bestseller: true
  },
  {
    id: 8,
    title: 'Civics & Citizenship',
    subject: 'civics',
    grade: 'skill-9-10',
    price: 299,
    originalPrice: 379,
    description: 'Understanding government, rights, and responsibilities through real-world scenarios.',
    longDescription: 'Become an informed citizen. This workbook explores democratic principles, fundamental rights, and civic responsibilities through case studies and contemporary issues.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop',
    features: ['Real-world scenarios', 'Case studies', 'Rights & duties', 'Democratic principles'],
    rating: 4.5,
    reviews: 76,
    inStock: true,
    bestseller: false
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Parent of Grade 6 Student',
    content: 'The Think workbooks transformed how my daughter approaches learning. The activity-based method keeps her engaged and excited about education.',
    rating: 5
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    role: 'Educator, Delhi',
    content: 'As a teacher for 15 years, I find Think\'s pedagogy exceptional. The progressive difficulty and concept-first approach truly works.',
    rating: 5
  },
  {
    id: 3,
    name: 'Anita Desai',
    role: 'Parent of KG Student',
    content: 'My son loves the colorful activities in the Foundation Skills book. Learning has become playtime for him!',
    rating: 5
  }
];

export const pedagogyBenefits = [
  {
    title: 'Concept-First Learning',
    description: 'Understanding the "why" before the "how" builds deeper knowledge.',
    icon: 'concept'
  },
  {
    title: 'Real-World Application',
    description: 'Every lesson connects to practical scenarios students can relate to.',
    icon: 'world'
  },
  {
    title: 'Level-Based Progression',
    description: 'Carefully structured difficulty that grows with student capability.',
    icon: 'progress'
  },
  {
    title: 'Visual Explanations',
    description: 'Complex ideas simplified through diagrams, charts, and illustrations.',
    icon: 'visual'
  },
  {
    title: 'Gamified Exercises',
    description: 'Learning through puzzles, games, and interactive challenges.',
    icon: 'game'
  },
  {
    title: 'Cognitive Enhancement',
    description: 'Activities designed to develop critical thinking and problem-solving.',
    icon: 'brain'
  }
];

export const uniqueContent = [
  {
    title: 'Activity-Based Books',
    description: 'Hands-on exercises that make learning interactive and memorable.'
  },
  {
    title: 'Game-Based Learning',
    description: 'Puzzles and challenges that turn education into play.'
  },
  {
    title: '4×4 Logic Grids',
    description: 'Mathematical and logical thinking through pattern recognition.'
  },
  {
    title: 'Matching Games',
    description: 'Reinforce concepts through engaging matching exercises.'
  },
  {
    title: 'Logic Puzzles',
    description: 'Develop critical thinking with age-appropriate brain teasers.'
  },
  {
    title: 'Skill Trackers',
    description: 'Monitor progress and celebrate achievements along the learning journey.'
  }
];
