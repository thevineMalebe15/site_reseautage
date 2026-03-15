import { useParams, Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { MapPin, Briefcase, GraduationCap, MessageCircle, Edit, FileText } from 'lucide-react';

export function Profile() {
  const { userId } = useParams();
  const { users, currentUser } = useAuth();
  
  const user = users.find(u => u.id === userId);

  if (!user) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Profil non trouvé</h2>
          <p className="text-gray-600 mt-2">L'utilisateur que vous recherchez n'existe pas.</p>
          <Link to="/">
            <Button className="mt-4">Retour à l'accueil</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const isOwnProfile = currentUser?.id === user.id;

  return (
    <Layout>
      <div className="space-y-6">
        {/* En-tête du profil */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Avatar className="h-32 w-32">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="text-3xl">{user.name[0]}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                    {user.title && (
                      <div className="flex items-center gap-2 text-lg text-gray-700 mt-1">
                        <Briefcase className="h-5 w-5" />
                        <span>{user.title}</span>
                      </div>
                    )}
                    {user.location && (
                      <div className="flex items-center gap-2 text-gray-600 mt-1">
                        <MapPin className="h-4 w-4" />
                        <span>{user.location}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {isOwnProfile ? (
                      <Link to="/edit-profile">
                        <Button>
                          <Edit className="h-4 w-4 mr-2" />
                          Éditer profil
                        </Button>
                      </Link>
                    ) : (
                      <Link to={`/chat?user=${user.id}`}>
                        <Button>
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>

                {user.bio && (
                  <p className="text-gray-700 mt-4">{user.bio}</p>
                )}

                {user.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {user.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-6">
            {/* Expérience */}
            {user.experience && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Expérience professionnelle
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{user.experience}</p>
                </CardContent>
              </Card>
            )}

            {/* Formation */}
            {user.education && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Formation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{user.education}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Colonne latérale */}
          <div className="space-y-6">
            {/* CV */}
            {user.cvUrl && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Curriculum Vitae</CardTitle>
                </CardHeader>
                <CardContent>
                  <a 
                    href={user.cvUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="outline" className="w-full">
                      <FileText className="h-4 w-4 mr-2" />
                      Télécharger CV
                    </Button>
                  </a>
                </CardContent>
              </Card>
            )}

            {/* Informations de contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-sm">{user.email}</p>
                </div>
                {user.location && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-sm text-gray-500">Localisation</p>
                      <p className="text-sm">{user.location}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
