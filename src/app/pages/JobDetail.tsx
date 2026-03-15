import { useParams, Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { MapPin, Briefcase, Building2, Calendar, User, ArrowLeft, Send } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function JobDetail() {
  const { jobId } = useParams();
  const { jobOffers, users } = useAuth();
  
  const job = jobOffers.find(j => j.id === jobId);
  const poster = job ? users.find(u => u.id === job.postedBy) : null;

  if (!job) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Offre non trouvée</h2>
          <p className="text-gray-600 mt-2">L'offre que vous recherchez n'existe pas.</p>
          <Link to="/jobs">
            <Button className="mt-4">Retour aux offres</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'CDI':
        return 'bg-green-100 text-green-800';
      case 'CDD':
        return 'bg-blue-100 text-blue-800';
      case 'Stage':
        return 'bg-purple-100 text-purple-800';
      case 'Freelance':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link to="/jobs">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux offres
          </Button>
        </Link>

        <div className="space-y-6">
          {/* En-tête de l'offre */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Building2 className="h-5 w-5" />
                      <span className="text-lg font-medium">{job.company}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-5 w-5" />
                      <span>{job.location}</span>
                    </div>

                    {job.salary && (
                      <div className="flex items-center gap-2 text-gray-700 font-medium">
                        <Briefcase className="h-5 w-5" />
                        <span>{job.salary}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Publié le {format(job.postedDate, 'dd MMMM yyyy', { locale: fr })}
                      </span>
                    </div>
                  </div>
                </div>

                <Badge className={getTypeColor(job.type)} style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                  {job.type}
                </Badge>
              </div>

              <Separator className="my-6" />

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3">Description du poste</h2>
                <p className="text-gray-700 leading-relaxed">{job.description}</p>
              </div>

              {/* Exigences */}
              {job.requirements.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-3">Exigences</h2>
                  <ul className="space-y-2">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-600 mt-1">✓</span>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Catégorie */}
              <div>
                <h2 className="text-xl font-semibold mb-3">Catégorie</h2>
                <Badge variant="secondary">{job.category}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Publié par */}
          {poster && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Publié par
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={poster.avatar} alt={poster.name} />
                    <AvatarFallback>{poster.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{poster.name}</h3>
                    <p className="text-gray-600">{poster.title}</p>
                    <p className="text-sm text-gray-500">{poster.location}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/profile/${poster.id}`}>
                      <Button variant="outline">Voir profil</Button>
                    </Link>
                    <Link to={`/chat?user=${poster.id}`}>
                      <Button>
                        <Send className="h-4 w-4 mr-2" />
                        Contacter
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Bouton de candidature */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardContent className="py-8 text-center">
              <h3 className="text-xl font-semibold mb-2">Intéressé par cette offre ?</h3>
              <p className="text-gray-600 mb-4">
                Contactez l'employeur pour postuler
              </p>
              {poster && (
                <Link to={`/chat?user=${poster.id}`}>
                  <Button size="lg">
                    <Send className="h-5 w-5 mr-2" />
                    Envoyer un message
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
