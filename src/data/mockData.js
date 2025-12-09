/**
 * MatchM8 - Mock Data
 * 
 * Placeholder data for rendering screens during development.
 * In production, this would be fetched from an API.
 */

// User profile data for matches
export const users = [
  {
    id: '1',
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    bio: 'CS student @ Stanford. Love competitive programming and board games. Looking for hackathon teammates!',
    location: 'San Francisco, CA',
    interests: ['Coding', 'Hackathons', 'Board Games', 'Chess'],
    matchScore: 92,
    availability: 'Weekends',
    lookingFor: ['Study Partners', 'Hackathon Team'],
    verified: true,
  },
  {
    id: '2',
    name: 'Maya Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    bio: 'Design student who loves gaming and creative projects. Always up for trying new things!',
    location: 'Los Angeles, CA',
    interests: ['Gaming', 'Design', 'Art', 'Music'],
    matchScore: 88,
    availability: 'Evenings',
    lookingFor: ['Gaming Buddies', 'Project Partners'],
    verified: true,
  },
  {
    id: '3',
    name: 'Jordan Kim',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop&crop=face',
    bio: 'MBA candidate interested in fintech and basketball. Seeking study group for CFA prep.',
    location: 'New York, NY',
    interests: ['Finance', 'Basketball', 'Networking', 'Startups'],
    matchScore: 85,
    availability: 'Flexible',
    lookingFor: ['Study Partners', 'Sports Buddies'],
    verified: false,
  },
  {
    id: '4',
    name: 'Sam Taylor',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
    bio: 'Medical student and trivia enthusiast. Looking for quiz night teammates and study accountability partners.',
    location: 'Chicago, IL',
    interests: ['Trivia', 'Medicine', 'Running', 'Podcasts'],
    matchScore: 79,
    availability: 'Mornings',
    lookingFor: ['Study Partners', 'Event Buddies'],
    verified: true,
  },
  {
    id: '5',
    name: 'Riley Park',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop&crop=face',
    bio: 'Full-stack developer and esports fan. Building cool stuff and looking for teammates for gaming tournaments.',
    location: 'Seattle, WA',
    interests: ['Esports', 'Web Dev', 'VR', 'Anime'],
    matchScore: 94,
    availability: 'Nights',
    lookingFor: ['Gaming Buddies', 'Hackathon Team'],
    verified: true,
  },
  {
    id: '6',
    name: 'Casey Morgan',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    bio: 'Grad student in physics. Love escape rooms and science fiction book clubs.',
    location: 'Boston, MA',
    interests: ['Physics', 'Escape Rooms', 'Sci-Fi', 'Photography'],
    matchScore: 81,
    availability: 'Weekends',
    lookingFor: ['Study Partners', 'Event Buddies'],
    verified: false,
  },
]

// Events data
export const events = [
  {
    id: '1',
    title: 'Tech Trivia Night',
    description: 'Test your knowledge of tech history, programming languages, and Silicon Valley lore. Teams of 4-6 players compete for glory and prizes!',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
    date: '2024-02-15',
    time: '7:00 PM',
    location: 'The Hacker Lounge, SF',
    address: '123 Innovation Blvd, San Francisco, CA 94102',
    category: 'Social',
    capacity: 48,
    attendees: 32,
    price: 'Free',
    host: {
      name: 'SF Tech Community',
      avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop',
    },
    tags: ['Trivia', 'Networking', 'Tech'],
    attendeesList: ['1', '2', '5'], // User IDs
  },
  {
    id: '2',
    title: 'Weekend Hackathon: AI Edition',
    description: 'Build something amazing with AI in 48 hours. Form teams, learn new skills, and compete for $10,000 in prizes.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop',
    date: '2024-02-24',
    time: '9:00 AM',
    location: 'TechHub Campus',
    address: '456 Startup Ave, San Francisco, CA 94103',
    category: 'Hackathon',
    capacity: 200,
    attendees: 156,
    price: '$25',
    host: {
      name: 'HackSF',
      avatar: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=100&h=100&fit=crop',
    },
    tags: ['AI', 'Hackathon', 'Competition'],
    attendeesList: ['1', '3', '5', '6'],
  },
  {
    id: '3',
    title: 'Board Game Meetup',
    description: 'Monthly board game session for strategy enthusiasts. We have Catan, Ticket to Ride, Wingspan, and many more!',
    image: 'https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=600&h=400&fit=crop',
    date: '2024-02-10',
    time: '2:00 PM',
    location: 'Game Cafe Downtown',
    address: '789 Play Street, San Francisco, CA 94104',
    category: 'Gaming',
    capacity: 24,
    attendees: 18,
    price: '$5',
    host: {
      name: 'Bay Area Boardgamers',
      avatar: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=100&h=100&fit=crop',
    },
    tags: ['Board Games', 'Social', 'Strategy'],
    attendeesList: ['1', '2', '4'],
  },
]

// Interest categories for onboarding
export const interestCategories = [
  {
    id: 'study',
    name: 'Study & Learning',
    icon: '📚',
    interests: ['Study Groups', 'Exam Prep', 'Language Exchange', 'Book Clubs', 'Tutoring'],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: '🎮',
    interests: ['PC Gaming', 'Console Gaming', 'Board Games', 'Esports', 'Tabletop RPGs'],
  },
  {
    id: 'tech',
    name: 'Tech & Building',
    icon: '💻',
    interests: ['Hackathons', 'Open Source', 'Startups', 'Web Dev', 'AI/ML'],
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: '⚽',
    interests: ['Running', 'Basketball', 'Soccer', 'Gym Buddies', 'Hiking'],
  },
  {
    id: 'social',
    name: 'Social Events',
    icon: '🎉',
    interests: ['Concerts', 'Trivia Nights', 'Networking', 'Escape Rooms', 'Food Tours'],
  },
  {
    id: 'creative',
    name: 'Creative',
    icon: '🎨',
    interests: ['Art', 'Music', 'Photography', 'Writing', 'Film'],
  },
]

// Chat messages for scheduler screen
export const chatMessages = [
  {
    id: '1',
    senderId: '1',
    content: "Hey! I saw you're also looking for hackathon teammates. What kind of projects are you into?",
    timestamp: '2024-02-08T14:30:00',
    type: 'text',
  },
  {
    id: '2',
    senderId: 'me',
    content: "Hi Alex! I'm really into AI/ML projects. I've done a few NLP projects before. What about you?",
    timestamp: '2024-02-08T14:35:00',
    type: 'text',
  },
  {
    id: '3',
    senderId: '1',
    content: "Perfect! I'm more on the full-stack side, so we'd complement each other well. Want to team up for the AI Hackathon on the 24th?",
    timestamp: '2024-02-08T14:40:00',
    type: 'text',
  },
  {
    id: '4',
    senderId: 'me',
    content: "Absolutely! Should we meet up beforehand to brainstorm ideas?",
    timestamp: '2024-02-08T14:42:00',
    type: 'text',
  },
  {
    id: '5',
    senderId: '1',
    content: "Great idea! How about coffee this Saturday?",
    timestamp: '2024-02-08T14:45:00',
    type: 'text',
  },
]

// Available time slots for scheduling
export const availableSlots = [
  { id: '1', date: '2024-02-10', time: '10:00 AM', duration: '1 hour' },
  { id: '2', date: '2024-02-10', time: '2:00 PM', duration: '1 hour' },
  { id: '3', date: '2024-02-11', time: '11:00 AM', duration: '1 hour' },
  { id: '4', date: '2024-02-11', time: '3:00 PM', duration: '1 hour' },
  { id: '5', date: '2024-02-12', time: '9:00 AM', duration: '1 hour' },
]

// Current user (for demo purposes)
export const currentUser = {
  id: 'me',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
  interests: ['Coding', 'AI/ML', 'Hackathons', 'Gaming'],
  location: 'San Francisco, CA',
}


