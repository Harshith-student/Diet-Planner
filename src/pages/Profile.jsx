import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { calculateTargets } from '../utils/DietCalculator';
import { Settings } from 'lucide-react';

export default function Profile() {
  const { userProfile, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    age: userProfile?.age || 30,
    gender: userProfile?.gender || 'male',
    height: userProfile?.height || 175,
    weight: userProfile?.weight || 80,
    targetWeight: userProfile?.targetWeight || 75,
    targetWeeks: userProfile?.targetWeeks || 12,
    activityLevel: userProfile?.activityLevel || 'sedentary'
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: (name === 'name' || name === 'gender' || name === 'activityLevel') 
        ? value 
        : Number(value) 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const targetStats = calculateTargets(formData);
      await updateProfile(userProfile.id, {
        ...formData,
        targetStats,
        profileComplete: true
      });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm dark:shadow-none border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="bg-primary/5 dark:bg-primary/10 px-8 py-6 border-b border-slate-100 dark:border-slate-700 flex items-center space-x-3">
          <Settings className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Your Diet Profile</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Age</label>
              <input type="number" name="age" required value={formData.age} onChange={handleChange} min="15" max="100" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Height (cm)</label>
              <input type="number" name="height" required value={formData.height} onChange={handleChange} min="100" max="250" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Weight (kg)</label>
              <input type="number" name="weight" required step="0.1" value={formData.weight} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Target Weight (kg)</label>
              <input type="number" name="targetWeight" required step="0.1" value={formData.targetWeight} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Timeline (Weeks to Goal)</label>
              <input type="number" name="targetWeeks" required value={formData.targetWeeks} onChange={handleChange} min="1" max="100" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Activity Level</label>
              <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
                <option value="sedentary">Sedentary (Little to no exercise)</option>
                <option value="lightlyActive">Lightly Active (1-3 days/week)</option>
                <option value="moderatelyActive">Moderately Active (3-5 days/week)</option>
                <option value="veryActive">Very Active (6-7 days/week)</option>
                <option value="extraActive">Extra Active (Labor job)</option>
              </select>
            </div>
          </div>
          
          <div className="pt-6">
            <button disabled={loading} type="submit" className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? 'Saving your profile...' : 'Generate My Custom Diet Plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
