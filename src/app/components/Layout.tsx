import { Link, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Home, User, MessageCircle, LogOut, PlusCircle, Briefcase } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) {
    return <>{children}</>;
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">RC</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">RéseauCongo</h1>
                <p className="text-xs text-gray-500">Connectez-vous, Progressez</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link to={`/profile/${currentUser.id}`}>
                <div className="flex items-center gap-2 hover:bg-gray-50 rounded-lg p-2 transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:block text-sm">{currentUser.name}</span>
                </div>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-20 sm:w-64 bg-white border-r min-h-[calc(100vh-73px)] p-4">
          <nav className="space-y-2">
            <Link to="/">
              <Button
                variant={isActive('/') ? 'default' : 'ghost'}
                className="w-full justify-start"
              >
                <Home className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Accueil</span>
              </Button>
            </Link>
            
            <Link to="/jobs">
              <Button
                variant={isActive('/jobs') ? 'default' : 'ghost'}
                className="w-full justify-start"
              >
                <Briefcase className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Offres d'emploi</span>
              </Button>
            </Link>
            
            <Link to={`/profile/${currentUser.id}`}>
              <Button
                variant={isActive(`/profile/${currentUser.id}`) ? 'default' : 'ghost'}
                className="w-full justify-start"
              >
                <User className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Mon Profil</span>
              </Button>
            </Link>

            <Link to="/edit-profile">
              <Button
                variant={isActive('/edit-profile') ? 'default' : 'ghost'}
                className="w-full justify-start"
              >
                <PlusCircle className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Éditer Profil</span>
              </Button>
            </Link>

            <Link to="/chat">
              <Button
                variant={isActive('/chat') ? 'default' : 'ghost'}
                className="w-full justify-start"
              >
                <MessageCircle className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Messages</span>
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}