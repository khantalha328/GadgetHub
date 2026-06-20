'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { IS_MOCK, auth } from '@/services/firebase';
import { 
  getUserProfile, 
  createUserProfile, 
  updateUserProfile as updateDbUserProfile 
} from '@/services/db';
import { UserProfile, UserRole } from '@/types';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<UserProfile>;
  signUp: (email: string, password: string, name: string, role?: UserRole) => Promise<UserProfile>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize and listen to Auth state changes
  useEffect(() => {
    if (IS_MOCK) {
      // Load any mock session from localStorage
      const activeMockUser = localStorage.getItem('gh_active_user');
      if (activeMockUser) {
        setUser(JSON.parse(activeMockUser));
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      try {
        if (firebaseUser) {
          // Fetch user profile from Firestore
          let profile = await getUserProfile(firebaseUser.uid);
          
          if (!profile) {
            // Fallback profile creation if auth exists but firestore record doesn't
            profile = await createUserProfile(firebaseUser.uid, {
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || 'Gadget Customer',
              role: 'customer'
            });
          }
          
          setUser(profile);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error synchronizing authenticated user profile:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = async (email: string, password: string): Promise<UserProfile> => {
    setLoading(true);
    try {
      if (IS_MOCK) {
        // Simulate network latency
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock credentials
        const formattedEmail = email.toLowerCase().trim();
        let uid = 'customer-uid';
        let displayName = 'Jane Doe';
        let role: UserRole = 'customer';

        if (formattedEmail === 'admin@gadgethub.com') {
          uid = 'admin-uid';
          displayName = 'Store Admin';
          role = 'admin';
        }

        // Get profile if exists in mock db, or create one
        let profile = await getUserProfile(uid);
        if (!profile || profile.email !== formattedEmail) {
          profile = await createUserProfile(uid, {
            email: formattedEmail,
            name: formattedEmail === 'admin@gadgethub.com' ? 'Store Admin' : 'Customer Account',
            role
          });
        }

        setUser(profile);
        localStorage.setItem('gh_active_user', JSON.stringify(profile));
        return profile;
      }

      // Real Firebase Sign In
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      let profile = await getUserProfile(userCredential.user.uid);
      if (!profile) {
        profile = await createUserProfile(userCredential.user.uid, {
          email: userCredential.user.email || '',
          name: userCredential.user.displayName || 'Gadget Customer',
          role: 'customer'
        });
      }
      setUser(profile);
      return profile;
    } catch (error) {
      console.error('Sign In Error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    email: string, 
    password: string, 
    name: string, 
    role: UserRole = 'customer'
  ): Promise<UserProfile> => {
    setLoading(true);
    try {
      if (IS_MOCK) {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Generate a random uid for the mock signup
        const uid = 'mock-user-' + Math.random().toString(36).substr(2, 9);
        
        // Let user designate admin if signing up with 'admin@' suffix or by parameter
        const finalRole = (email.toLowerCase().includes('admin@') || role === 'admin') ? 'admin' : 'customer';
        
        const profile = await createUserProfile(uid, {
          email: email.toLowerCase().trim(),
          name,
          role: finalRole as UserRole
        });
        
        // Do NOT auto-login: user must sign in manually after registration
        return profile;
      }

      // Real Firebase Sign Up — create account & profile, but do NOT auto-login.
      // Firebase's createUserWithEmailAndPassword auto-signs in the user via onAuthStateChanged,
      // so we must immediately sign them out to enforce the manual login flow.
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const profile = await createUserProfile(userCredential.user.uid, {
        email: email.toLowerCase().trim(),
        name,
        role
      });
      // Sign out immediately so the user must log in manually
      await firebaseSignOut(auth);
      return profile;
    } catch (error) {
      console.error('Sign Up Error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async (): Promise<void> => {
    setLoading(true);
    try {
      if (IS_MOCK) {
        await new Promise(resolve => setTimeout(resolve, 500));
        setUser(null);
        localStorage.removeItem('gh_active_user');
        return;
      }
      
      await firebaseSignOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Sign Out Error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>): Promise<void> => {
    if (!user) throw new Error('No authenticated user profile loaded.');
    
    try {
      await updateDbUserProfile(user.uid, updates);
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      
      if (IS_MOCK) {
        localStorage.setItem('gh_active_user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Update Profile Error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
