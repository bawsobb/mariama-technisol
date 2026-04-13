import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const translations = {
  fr: {
    title: 'Connexion administrateur',
    email: 'Email',
    password: 'Mot de passe',
    login: 'Se connecter',
    cancel: 'Annuler',
    error: 'Email ou mot de passe incorrect',
    success: 'Connexion réussie'
  },
  en: {
    title: 'Admin login',
    email: 'Email',
    password: 'Password',
    login: 'Login',
    cancel: 'Cancel',
    error: 'Invalid email or password',
    success: 'Login successful'
  },
  bm: {
    title: 'Admin donni',
    email: 'Imɛli',
    password: 'Daɲɛgafe',
    login: 'Ka don',
    cancel: 'Ka ban',
    error: 'Imɛli walima daɲɛgafe tɛ ɲɛ',
    success: 'Donni kɛra kosɔbɛ'
  }
};

const AdminLogin = ({ language, onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { toast } = useToast();
  const t = translations[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (email === 'admin@technisol.com' && password === 'admin123') {
      toast({
        title: t.success,
        description: '✅ ' + t.success
      });
      onLogin();
    } else {
      toast({
        title: t.error,
        description: '❌ ' + t.error,
        variant: 'destructive'
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-slate-900 rounded-lg shadow-2xl border border-slate-700 w-full max-w-md p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F39C12]/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#F39C12]" />
            </div>
            <h2 className="text-xl font-bold text-white">{t.title}</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:text-[#F39C12] hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email" className="text-white/80 text-sm mb-2 block">
              {t.email}
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@technisol.com"
              className="bg-slate-800 border-slate-700 text-white placeholder:text-white/40"
              required
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-white/80 text-sm mb-2 block">
              {t.password}
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-slate-800 border-slate-700 text-white placeholder:text-white/40"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-slate-700 text-white hover:bg-slate-800"
            >
              {t.cancel}
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#F39C12] hover:bg-[#F39C12]/90 text-white"
            >
              {t.login}
            </Button>
          </div>
        </form>

        <div className="mt-4 p-3 bg-slate-800/50 rounded border border-slate-700">
          <p className="text-xs text-white/60 text-center">
            Demo: admin@technisol.com / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;