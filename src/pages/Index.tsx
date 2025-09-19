import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Building2 } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto redirect to login after a brief moment
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
      <div className="text-center text-white">
        <div className="flex items-center justify-center mb-8">
          <Building2 className="h-16 w-16 mr-4" />
          <span className="text-6xl font-bold">Makin</span>
        </div>
        <h1 className="text-4xl font-bold mb-4">Building Connections, Powering Progress</h1>
        <p className="text-xl text-white/90 mb-8">Your comprehensive rental management platform</p>
        <div className="space-x-4">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => navigate('/login')}
            className="bg-white/10 text-white border-white/20 hover:bg-white/20"
          >
            Go to Login
          </Button>
          <Button 
            variant="gradient" 
            size="lg" 
            onClick={() => navigate('/dashboard')}
          >
            View Dashboard
          </Button>
        </div>
        <p className="mt-8 text-white/70 text-sm">Redirecting to login in 2 seconds...</p>
      </div>
    </div>
  );
};

export default Index;
