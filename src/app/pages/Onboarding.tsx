import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { ChevronRight, Sparkles, X } from 'lucide-react';
import { toast } from 'sonner';

const TOTAL_STEPS = 7;

export function Onboarding() {
  const { currentUser, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    title: '',
    location: '',
    bio: '',
    skills: [] as string[],
    experience: '',
    education: '',
    avatar: currentUser?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.id}`,
  });

  const [tempInput, setTempInput] = useState('');

  const progress = (currentStep / TOTAL_STEPS) * 100;

  const addSkill = () => {
    if (tempInput.trim() && !formData.skills.includes(tempInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, tempInput.trim()],
      });
      setTempInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove),
    });
  };

  const handleNext = () => {
    // Validation pour chaque étape
    if (currentStep === 1 && !formData.name.trim()) {
      toast.error('Veuillez entrer votre nom');
      return;
    }
    if (currentStep === 2 && !formData.title.trim()) {
      toast.error('Partagez-nous votre super-pouvoir !');
      return;
    }
    if (currentStep === 3 && !formData.location.trim()) {
      toast.error('Où êtes-vous basé(e) ?');
      return;
    }
    
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleFinish = () => {
    if (!formData.bio.trim()) {
      toast.error('Parlez-nous un peu de vous !');
      return;
    }

    updateProfile({
      name: formData.name,
      title: formData.title,
      location: formData.location,
      bio: formData.bio,
      skills: formData.skills,
      experience: formData.experience,
      education: formData.education,
      avatar: formData.avatar,
    });

    toast.success('🎉 Profil complété avec succès !');
    navigate('/');
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Ravi de vous rencontrer ! 👋
              </h2>
              <p className="text-lg text-gray-600">
                Comment vous appelez-vous ?
              </p>
            </div>
            <Input
              placeholder="Votre nom complet"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="text-lg py-6"
              autoFocus
              onKeyPress={(e) => e.key === 'Enter' && handleNext()}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Super, {formData.name.split(' ')[0]} !
              </h2>
              <p className="text-lg text-gray-600">
                Quel est votre super-pouvoir professionnel ?
              </p>
              <p className="text-sm text-gray-500 mt-1">
                (Votre titre ou profession)
              </p>
            </div>
            <Input
              placeholder="Ex: Développeur Full Stack, Médecin, Entrepreneur..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="text-lg py-6"
              autoFocus
              onKeyPress={(e) => e.key === 'Enter' && handleNext()}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mb-4">
                <span className="text-3xl">📍</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Génial ! 🎯
              </h2>
              <p className="text-lg text-gray-600">
                Où exercez-vous votre talent ?
              </p>
            </div>
            <Input
              placeholder="Ex: Kinshasa, Brazzaville, Lubumbashi..."
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="text-lg py-6"
              autoFocus
              onKeyPress={(e) => e.key === 'Enter' && handleNext()}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-4">
                <span className="text-3xl">✨</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Parlez-nous de vous ! 💫
              </h2>
              <p className="text-lg text-gray-600">
                Qu'est-ce qui vous rend unique ?
              </p>
            </div>
            <Textarea
              placeholder="Racontez votre parcours, vos passions, ce qui vous motive..."
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="text-lg py-4 min-h-[150px]"
              autoFocus
            />
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Vos compétences clés 🔥
              </h2>
              <p className="text-lg text-gray-600">
                Dans quoi êtes-vous excellent(e) ?
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: Leadership, JavaScript, Négociation..."
                  value={tempInput}
                  onChange={(e) => setTempInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="text-lg py-6"
                  autoFocus
                />
                <Button onClick={addSkill} size="lg" type="button">
                  Ajouter
                </Button>
              </div>
              
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
                  {formData.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      className="text-sm py-2 px-3 bg-gradient-to-r from-green-600 to-blue-600"
                    >
                      {skill}
                      <button
                        onClick={() => removeSkill(skill)}
                        className="ml-2 hover:text-red-200"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              
              {formData.skills.length === 0 && (
                <p className="text-sm text-gray-500 text-center">
                  Ajoutez au moins une compétence
                </p>
              )}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full mb-4">
                <span className="text-3xl">💼</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Votre expérience professionnelle 📈
              </h2>
              <p className="text-lg text-gray-600">
                Parlez-nous de votre parcours
              </p>
              <p className="text-sm text-gray-500 mt-1">
                (Optionnel - vous pouvez passer)
              </p>
            </div>
            <Textarea
              placeholder="Ex: 5 ans en tant que développeur chez TechCongo, spécialisé en applications web..."
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="text-lg py-4 min-h-[150px]"
              autoFocus
            />
          </div>
        );

      case 7:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Votre formation académique 📚
              </h2>
              <p className="text-lg text-gray-600">
                Quel est votre parcours éducatif ?
              </p>
              <p className="text-sm text-gray-500 mt-1">
                (Optionnel - vous pouvez passer)
              </p>
            </div>
            <Textarea
              placeholder="Ex: Master en Informatique à l'Université de Kinshasa..."
              value={formData.education}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              className="text-lg py-4 min-h-[150px]"
              autoFocus
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Barre de progression */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Étape {currentStep} sur {TOTAL_STEPS}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Contenu de l'étape */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {getStepContent()}

          {/* Boutons de navigation */}
          <div className="flex gap-4 mt-8">
            {currentStep < TOTAL_STEPS ? (
              <>
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="flex-1 text-lg py-6"
                >
                  Continuer
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                {currentStep > 4 && (
                  <Button
                    onClick={handleSkip}
                    variant="outline"
                    size="lg"
                    className="text-lg py-6"
                  >
                    Passer
                  </Button>
                )}
              </>
            ) : (
              <Button
                onClick={handleFinish}
                size="lg"
                className="flex-1 text-lg py-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              >
                Terminer mon profil 🎉
              </Button>
            )}
          </div>

          {/* Indicateur de retour */}
          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700"
            >
              ← Retour
            </button>
          )}
        </div>

        {/* Message d'encouragement */}
        <div className="text-center mt-6 text-sm text-gray-600">
          ✨ Prenez votre temps, chaque détail compte !
        </div>
      </div>
    </div>
  );
}
