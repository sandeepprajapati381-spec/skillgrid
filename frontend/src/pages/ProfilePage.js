import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, Mail, User as UserIcon } from 'lucide-react';

export default function ProfilePage({ user }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6" data-testid="profile-page">
      <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="rounded-full mb-6">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Button>

        <Card className="glass p-8 rounded-3xl">
          <div className="text-center mb-8">
            <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-blue-500">
              <AvatarImage src={user.picture} />
              <AvatarFallback className="text-4xl">{user.name[0]}</AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-gray-600 capitalize">{user.role}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 glass rounded-2xl">
              <Mail className="w-6 h-6 text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 glass rounded-2xl">
              <UserIcon className="w-6 h-6 text-purple-600" />
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-semibold capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
