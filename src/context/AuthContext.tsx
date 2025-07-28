
'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  getAuth, 
  onAuthStateChanged, 
  User, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  updateProfile,
  GoogleAuthProvider,
  FacebookAuthProvider,
  TwitterAuthProvider,
  signInWithPopup,
  AuthProvider as FirebaseAuthProvider,
  sendPasswordResetEmail,
} from "firebase/auth";
import { app } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithProvider: (providerName: 'google' | 'facebook' | 'x') => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
const twitterProvider = new TwitterAuthProvider();


export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  
  const login = async (email: string, pass: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      router.push('/dashboard');
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Erreur de connexion",
        description: error.message || "Une erreur est survenue.",
      });
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, pass: string, name: string) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      if(userCredential.user) {
        await updateProfile(userCredential.user, { displayName: name });
        // Manually update the user state as updateProfile doesn't trigger onAuthStateChanged
        setUser({...userCredential.user, displayName: name});
      }
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur d'inscription",
        description: error.message || "Une erreur est survenue.",
      });
    } finally {
      setLoading(false);
    }
  };

  const loginWithProvider = async (providerName: 'google' | 'facebook' | 'x') => {
    setLoading(true);
    let provider: FirebaseAuthProvider;
    switch (providerName) {
      case 'google':
        provider = googleProvider;
        break;
      case 'facebook':
        provider = facebookProvider;
        break;
      case 'x':
        provider = twitterProvider;
        break;
      default:
        toast({ variant: "destructive", title: "Fournisseur inconnu" });
        setLoading(false);
        return;
    }
    
    try {
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur de connexion",
        description: error.message || `Une erreur est survenue avec ${providerName}.`,
      });
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Erreur de déconnexion",
        description: error.message || "Une erreur est survenue.",
      });
    } finally {
        setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Email envoyé",
        description: "Un lien de réinitialisation de mot de passe a été envoyé à votre adresse e-mail.",
      });
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Impossible d'envoyer l'e-mail de réinitialisation.",
      });
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (loading) return;

    const authPages = ['/login', '/register', '/forgot-password'];
    const isAuthPage = authPages.includes(pathname);
    
    if (!user && !isAuthPage) {
        router.push('/login');
    }
    
    if (user && isAuthPage) {
        router.push('/dashboard');
    }

  }, [user, loading, pathname, router]);


  const value = {
    user,
    loading,
    login,
    register,
    logout,
    loginWithProvider,
    resetPassword,
  };

  // This logic is what causes the long loading screen.
  // We can optimize it by rendering the children directly and letting the useEffect handle redirection.
  // const authPages = ['/login', '/register', '/forgot-password'];
  // const isAuthPage = authPages.includes(pathname);
  
  // if(loading || (!user && !isAuthPage) || (user && isAuthPage)) {
  //   return (
  //       <div className="flex h-screen w-full items-center justify-center">
  //           <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  //       </div>
  //   )
  // }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
