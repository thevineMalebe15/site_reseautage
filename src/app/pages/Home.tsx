import { useAuth } from '../contexts/AuthContext';
import { ProfileCard } from '../components/ProfileCard';
import { Layout } from '../components/Layout';
import { Input } from '../components/ui/input';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function Home() {
  const { users, currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  // Filtrer les utilisateurs (exclure l'utilisateur actuel)
  const otherUsers = users.filter(u => u.id !== currentUser?.id);

  // Recherche
  const filteredUsers = otherUsers.filter(user => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.title.toLowerCase().includes(query) ||
      user.location.toLowerCase().includes(query) ||
      user.skills.some(skill => skill.toLowerCase().includes(query))
    );
  });

  return (
    <Layout>
      <div>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Découvrez des professionnels
          </h2>
          <p className="text-gray-600">
            Connectez-vous avec des talents de toute la République Démocratique du Congo
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Rechercher par nom, titre, lieu ou compétence..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Grille de profils */}
        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map(user => (
              <ProfileCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">Aucun profil trouvé</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
