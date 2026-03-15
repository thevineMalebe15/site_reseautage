import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  title: string;
  location: string;
  bio: string;
  avatar: string;
  skills: string[];
  experience: string;
  education: string;
  cvUrl?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
}

export interface JobOffer {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'CDI' | 'CDD' | 'Stage' | 'Freelance';
  salary?: string;
  description: string;
  requirements: string[];
  postedBy: string; // user ID
  postedDate: Date;
  category: string;
}

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  messages: Message[];
  jobOffers: JobOffer[];
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  updateProfile: (profile: Partial<User>) => void;
  sendMessage: (receiverId: string, content: string) => void;
  getConversation: (userId: string) => Message[];
  getConversations: () => Array<{ user: User; lastMessage: Message }>;
  createJobOffer: (offer: Omit<JobOffer, 'id' | 'postedBy' | 'postedDate'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Marie Kabila',
    email: 'marie.kabila@example.cd',
    title: 'Ingénieure Logiciel',
    location: 'Kinshasa, RDC',
    bio: 'Passionnée par le développement web et mobile. 5 ans d\'expérience dans la création d\'applications innovantes.',
    avatar: 'https://images.unsplash.com/photo-1573162915955-6a8ba9d2fe20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbmdpbmVlciUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzczNTkzNzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['React', 'Node.js', 'Python', 'MongoDB'],
    experience: 'Développeuse Senior chez TechCongo (2020-présent)',
    education: 'Master en Informatique - Université de Kinshasa',
  },
  {
    id: '2',
    name: 'Dr. Joseph Tshisekedi',
    email: 'joseph.t@example.cd',
    title: 'Médecin Généraliste',
    location: 'Lubumbashi, RDC',
    bio: 'Médecin dévoué avec 10 ans d\'expérience en médecine générale et santé publique.',
    avatar: 'https://images.unsplash.com/photo-1645736593731-4eef033ac37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFuJTIwZG9jdG9yJTIwbWVkaWNhbHxlbnwxfHx8fDE3NzM1OTM3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Médecine générale', 'Santé publique', 'Pédiatrie'],
    experience: 'Médecin à l\'Hôpital Général de Lubumbashi',
    education: 'Doctorat en Médecine - UNILU',
  },
  {
    id: '3',
    name: 'Grace Mukendi',
    email: 'grace.m@example.cd',
    title: 'Enseignante de Mathématiques',
    location: 'Goma, RDC',
    bio: 'Enseignante passionnée, spécialisée dans l\'enseignement des mathématiques au niveau secondaire.',
    avatar: 'https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVhY2hlciUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NzM1OTM3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Mathématiques', 'Pédagogie', 'Formation'],
    experience: 'Professeur au Lycée de Goma (2018-présent)',
    education: 'Licence en Sciences Mathématiques',
  },
  {
    id: '4',
    name: 'Patrick Kambale',
    email: 'patrick.k@example.cd',
    title: 'Chef d\'Entreprise',
    location: 'Kinshasa, RDC',
    bio: 'Entrepreneur innovant, fondateur de plusieurs startups dans le secteur technologique.',
    avatar: 'https://images.unsplash.com/photo-1765648684630-ac9c15ac98d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhZnJpY2FuJTIwYnVzaW5lc3MlMjBwZXJzb258ZW58MXx8fHwxNzczNTkzNzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Entrepreneuriat', 'Marketing', 'Gestion', 'Innovation'],
    experience: 'Fondateur & CEO de InnovCongo',
    education: 'MBA - ISC Kinshasa',
  },
  {
    id: '5',
    name: 'Sarah Ngandu',
    email: 'sarah.n@example.cd',
    title: 'Architecte',
    location: 'Kinshasa, RDC',
    bio: 'Architecte spécialisée dans le design urbain durable et l\'architecture moderne.',
    avatar: 'https://images.unsplash.com/photo-1657448740120-001a2345ab81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZW50cmVwcmVuZXVyJTIwc3RhcnR1cCUyMG9mZmljZXxlbnwxfHx8fDE3NzM1OTM3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Architecture', 'Design urbain', 'AutoCAD', 'SketchUp'],
    experience: 'Architecte principale chez UrbanDesign Congo',
    education: 'Master en Architecture - UPC',
  },
  {
    id: '6',
    name: 'Jean-Pierre Lumeka',
    email: 'jp.lumeka@example.cd',
    title: 'Expert Comptable',
    location: 'Kinshasa, RDC',
    bio: 'Expert comptable certifié avec 15 ans d\'expérience en audit et conseil financier.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jean-Pierre',
    skills: ['Audit', 'Comptabilité', 'Finance', 'Fiscalité'],
    experience: 'Directeur Financier chez Finance Plus',
    education: 'Master en Finance - ISC Kinshasa',
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: '2',
      receiverId: '1',
      content: 'Bonjour Marie, j\'ai vu votre profil et je suis intéressé par une collaboration.',
      timestamp: new Date('2026-03-14T10:30:00'),
    },
    {
      id: '2',
      senderId: '1',
      receiverId: '2',
      content: 'Bonjour Dr. Tshisekedi ! Avec plaisir, de quel type de collaboration s\'agit-il ?',
      timestamp: new Date('2026-03-14T11:00:00'),
    },
  ]);

  const [jobOffers, setJobOffers] = useState<JobOffer[]>([
    {
      id: '1',
      title: 'Développeur Full Stack',
      company: 'TechCongo',
      location: 'Kinshasa, RDC',
      type: 'CDI',
      salary: '150000 - 200000 CDF',
      description: 'Nous recherchons un développeur full stack passionné pour rejoindre notre équipe dynamique. Vous travaillerez sur des projets innovants pour des clients locaux et internationaux. L\'opportunité idéale pour développer vos compétences dans un environnement stimulant.',
      requirements: ['3+ ans d\'expérience en React', 'Node.js et Express', 'MongoDB ou PostgreSQL', 'Maîtrise de Git'],
      postedBy: '4',
      postedDate: new Date('2026-03-14T09:00:00'),
      category: 'Développement',
    },
    {
      id: '2',
      title: 'Ingénieur en Architecture',
      company: 'UrbanDesign Congo',
      location: 'Kinshasa, RDC',
      type: 'CDD',
      salary: '120000 - 180000 CDF',
      description: 'Rejoignez notre équipe pour concevoir des projets de développement urbain durables. Vous serez impliqué dans la conception de bâtiments modernes et de plans d\'urbanisme innovants pour la capitale.',
      requirements: ['Diplôme en Architecture', 'Maîtrise d\'AutoCAD et SketchUp', 'Expérience en gestion de projet', 'Permis de construire RDC'],
      postedBy: '5',
      postedDate: new Date('2026-03-13T10:00:00'),
      category: 'Architecture',
    },
    {
      id: '3',
      title: 'Médecin Généraliste',
      company: 'Clinique Espoir',
      location: 'Lubumbashi, RDC',
      type: 'CDI',
      salary: '200000 - 300000 CDF',
      description: 'Clinique privée recherche médecin généraliste pour consultations ambulatoires. Excellente opportunité de contribuer à l\'amélioration de la santé de notre communauté dans un environnement professionnel bien équipé.',
      requirements: ['Diplôme de docteur en médecine', 'Inscription à l\'ordre des médecins', 'Expérience en médecine générale', 'Excellentes compétences relationnelles'],
      postedBy: '2',
      postedDate: new Date('2026-03-12T08:30:00'),
      category: 'Santé',
    },
    {
      id: '4',
      title: 'Professeur de Mathématiques',
      company: 'Lycée Excellence',
      location: 'Brazzaville, RC',
      type: 'CDI',
      salary: '90000 - 120000 CDF',
      description: 'Établissement d\'enseignement secondaire recherche professeur de mathématiques qualifié. Vous enseignerez à des classes de lycée et participerez au développement du programme éducatif de l\'école.',
      requirements: ['Licence en Mathématiques ou équivalent', 'Expérience en enseignement', 'Pédagogie innovante', 'Passion pour l\'éducation'],
      postedBy: '3',
      postedDate: new Date('2026-03-11T14:00:00'),
      category: 'Éducation',
    },
    {
      id: '5',
      title: 'Gestionnaire Marketing Digital',
      company: 'MarketPro Congo',
      location: 'Kinshasa, RDC',
      type: 'CDI',
      salary: '130000 - 170000 CDF',
      description: 'Agence de marketing digital cherche un gestionnaire créatif pour développer des stratégies marketing pour nos clients. Vous gérerez les campagnes sur les réseaux sociaux, le SEO et les publicités en ligne.',
      requirements: ['Expérience en marketing digital', 'Maîtrise des réseaux sociaux', 'Google Analytics et Ads', 'Excellente communication écrite'],
      postedBy: '1',
      postedDate: new Date('2026-03-10T11:00:00'),
      category: 'Marketing',
    },
    {
      id: '6',
      title: 'Stagiaire en Développement Web',
      company: 'WebSolutions Congo',
      location: 'Kinshasa, RDC',
      type: 'Stage',
      salary: '40000 CDF',
      description: 'Stage de 6 mois pour étudiants passionnés par le développement web. Vous apprendrez les technologies modernes et travaillerez sur des projets réels sous la supervision de développeurs expérimentés.',
      requirements: ['Étudiant en Informatique', 'Bases en HTML/CSS/JavaScript', 'Motivation et désir d\'apprendre', 'Disponibilité 5 jours/semaine'],
      postedBy: '4',
      postedDate: new Date('2026-03-09T09:00:00'),
      category: 'Développement',
    },
    {
      id: '7',
      title: 'Consultant Financier Freelance',
      company: 'Finance Plus',
      location: 'Kinshasa, RDC',
      type: 'Freelance',
      description: 'Recherche consultant financier pour missions ponctuelles d\'audit et conseil. Vous accompagnerez nos clients dans l\'optimisation de leur gestion financière et la conformité réglementaire.',
      requirements: ['Diplôme en Finance ou Comptabilité', 'Certification CPA ou équivalent', '5+ ans d\'expérience', 'Autonomie et rigueur'],
      postedBy: '6',
      postedDate: new Date('2026-03-08T10:30:00'),
      category: 'Finance',
    },
  ]);

  // Charger l'utilisateur depuis localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const signup = (email: string, password: string, name: string): boolean => {
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      title: '',
      location: '',
      bio: '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=200`,
      skills: [],
      experience: '',
      education: '',
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateProfile = (profile: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...profile };
      setCurrentUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Mettre à jour dans la liste des utilisateurs
      setUsers(users.map(u => u.id === currentUser.id ? updatedUser : u));
    }
  };

  const sendMessage = (receiverId: string, content: string) => {
    if (!currentUser) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId,
      content,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
  };

  const getConversation = (userId: string): Message[] => {
    if (!currentUser) return [];

    return messages
      .filter(m => 
        (m.senderId === currentUser.id && m.receiverId === userId) ||
        (m.senderId === userId && m.receiverId === currentUser.id)
      )
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  };

  const getConversations = () => {
    if (!currentUser) return [];

    const conversationUsers = new Set<string>();
    messages.forEach(m => {
      if (m.senderId === currentUser.id) conversationUsers.add(m.receiverId);
      if (m.receiverId === currentUser.id) conversationUsers.add(m.senderId);
    });

    return Array.from(conversationUsers).map(userId => {
      const user = users.find(u => u.id === userId)!;
      const conversation = getConversation(userId);
      const lastMessage = conversation[conversation.length - 1];
      
      return { user, lastMessage };
    }).sort((a, b) => b.lastMessage.timestamp.getTime() - a.lastMessage.timestamp.getTime());
  };

  const createJobOffer = (offer: Omit<JobOffer, 'id' | 'postedBy' | 'postedDate'>) => {
    if (!currentUser) return;

    const newJobOffer: JobOffer = {
      id: Date.now().toString(),
      ...offer,
      postedBy: currentUser.id,
      postedDate: new Date(),
    };

    setJobOffers([...jobOffers, newJobOffer]);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        messages,
        jobOffers,
        login,
        signup,
        logout,
        updateProfile,
        sendMessage,
        getConversation,
        getConversations,
        createJobOffer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}