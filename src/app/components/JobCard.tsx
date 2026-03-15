import { Link } from 'react-router';
import { JobOffer } from '../contexts/AuthContext';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Briefcase, Calendar, Building2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

interface JobCardProps {
  job: JobOffer;
}

export function JobCard({ job }: JobCardProps) {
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
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2">{job.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <Building2 className="h-4 w-4" />
              <span>{job.company}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </div>
          </div>
          <Badge className={getTypeColor(job.type)}>
            {job.type}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-gray-600 line-clamp-3 mb-4">
          {job.description}
        </p>
        
        {job.salary && (
          <div className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-3">
            <Briefcase className="h-4 w-4" />
            <span>Salaire: {job.salary}</span>
          </div>
        )}

        {job.requirements.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {job.requirements.slice(0, 3).map((req, index) => (
              <Badge key={index} variant="outline">
                {req}
              </Badge>
            ))}
            {job.requirements.length > 3 && (
              <Badge variant="outline">+{job.requirements.length - 3}</Badge>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-gray-500 mt-4">
          <Calendar className="h-3 w-3" />
          <span>
            Publié {formatDistanceToNow(job.postedDate, { addSuffix: true, locale: fr })}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Link to={`/jobs/${job.id}`} className="w-full">
          <Button variant="default" className="w-full">
            Voir les détails
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
