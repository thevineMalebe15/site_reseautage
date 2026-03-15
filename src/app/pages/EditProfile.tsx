import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Upload, X, Plus } from 'lucide-react';
import { toast } from 'sonner';

export function EditProfile() {
  const { currentUser, updateProfile } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    title: currentUser?.title || '',
    location: currentUser?.location || '',
    bio: currentUser?.bio || '',
    experience: currentUser?.experience || '',
    education: currentUser?.education || '',
    avatar: currentUser?.avatar || '',
  });

  const [skills, setSkills] = useState<string[]>(currentUser?.skills || []);
  const [newSkill, setNewSkill] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          avatar: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFile(file);
      toast.success('CV sélectionné : ' + file.name);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simuler l'upload du CV (dans une vraie app, on uploadrait vers un serveur)
    let cvUrl = currentUser?.cvUrl;
    if (cvFile) {
      cvUrl = URL.createObjectURL(cvFile);
    }

    updateProfile({
      ...formData,
      skills,
      cvUrl,
    });

    toast.success('Profil mis à jour avec succès !');
    navigate(`/profile/${currentUser?.id}`);
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Éditer mon profil</h2>
          <p className="text-gray-600 mt-2">
            Complétez votre profil pour vous démarquer auprès des recruteurs
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photo de profil */}
          <Card>
            <CardHeader>
              <CardTitle>Photo de profil</CardTitle>
              <CardDescription>
                Choisissez une photo professionnelle
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={formData.avatar} alt={formData.name} />
                  <AvatarFallback className="text-2xl">
                    {formData.name[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Changer la photo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informations de base */}
          <Card>
            <CardHeader>
              <CardTitle>Informations de base</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Titre professionnel</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Ex: Ingénieur Logiciel, Médecin, Enseignant..."
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Localisation</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="Ex: Kinshasa, RDC"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">À propos</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder="Présentez-vous en quelques lignes..."
                  value={formData.bio}
                  onChange={handleChange}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Compétences */}
          <Card>
            <CardHeader>
              <CardTitle>Compétences</CardTitle>
              <CardDescription>
                Ajoutez vos compétences professionnelles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: React, Python, Design..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" onClick={addSkill}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-2 hover:text-red-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Expérience */}
          <Card>
            <CardHeader>
              <CardTitle>Expérience professionnelle</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                name="experience"
                placeholder="Décrivez votre expérience professionnelle..."
                value={formData.experience}
                onChange={handleChange}
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Formation */}
          <Card>
            <CardHeader>
              <CardTitle>Formation</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                name="education"
                placeholder="Décrivez votre parcours académique..."
                value={formData.education}
                onChange={handleChange}
                rows={3}
              />
            </CardContent>
          </Card>

          {/* CV */}
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Vitae</CardTitle>
              <CardDescription>
                Téléchargez votre CV (PDF recommandé)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <input
                ref={cvInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleCvChange}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => cvInputRef.current?.click()}
                className="w-full"
              >
                <Upload className="h-4 w-4 mr-2" />
                {cvFile ? cvFile.name : currentUser?.cvUrl ? 'Remplacer le CV' : 'Télécharger un CV'}
              </Button>
            </CardContent>
          </Card>

          {/* Boutons d'action */}
          <div className="flex gap-4">
            <Button type="submit" className="flex-1">
              Enregistrer les modifications
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(`/profile/${currentUser?.id}`)}
            >
              Annuler
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
