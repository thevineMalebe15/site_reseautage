import { Link } from 'react-router';
import { User } from '../contexts/AuthContext';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Briefcase, MessageCircle } from 'lucide-react';

interface ProfileCardProps {
  user: User;
}

export function ProfileCard({ user }: ProfileCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Avatar className="h-24 w-24">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
        </div>
        <h3 className="font-semibold text-lg">{user.name}</h3>
        {user.title && (
          <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
            <Briefcase className="h-4 w-4" />
            <span>{user.title}</span>
          </div>
        )}
        {user.location && (
          <div className="flex items-center justify-center gap-1 text-sm text-gray-500">
            <MapPin className="h-3 w-3" />
            <span>{user.location}</span>
          </div>
        )}
      </CardHeader>
      
      <CardContent>
        {user.bio && (
          <p className="text-sm text-gray-600 line-clamp-3 mb-4">{user.bio}</p>
        )}
        
        {user.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {user.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="secondary">
                {skill}
              </Badge>
            ))}
            {user.skills.length > 3 && (
              <Badge variant="outline">+{user.skills.length - 3}</Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex gap-2">
        <Link to={`/profile/${user.id}`} className="flex-1">
          <Button variant="outline" className="w-full">
            Voir profil
          </Button>
        </Link>
        <Link to={`/chat?user=${user.id}`}>
          <Button size="icon" variant="default">
            <MessageCircle className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
