import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { analyzeMenuImage } from '../services/ai';
import { UploadCloud, Loader2, Sparkles, AlertCircle, CheckCircle2, ChevronRight, Utensils, PlusCircle, Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AiPlanner() {
  const { userProfile, updateWeeklyPlan } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [plan, setPlan] = useState(userProfile?.weeklyPlan || null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setError('');
    } else {
      setError('Please upload a valid image file (PNG, JPG).');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    
    setLoading(true);
    setError('');
    
    try {
      const stats = userProfile?.targetStats;
      if (!stats) {
        throw new Error("Target stats missing. Please complete your profile first.");
      }
      
      const result = await analyzeMenuImage(selectedFile, stats);
      
      if (result && result.weeklyPlan) {
        setPlan(result.weeklyPlan);
        await updateWeeklyPlan(userProfile.id, result.weeklyPlan);
      } else {
        throw new Error("AI returned invalid structure.");
      }
      
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong while analyzing the menu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-300 pb-12">
      
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50 w-full transition-all">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-indigo-500" />
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">AI Meal Planner</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => navigate('/dashboard')} className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition">
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">

        <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 lg:p-8 shadow-sm dark:shadow-none border border-slate-200 dark:border-slate-700 mb-8 max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Upload Your Menu</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Snap a photo of your weekly cafeteria menu, meal prep list, or restaurant specials.</p>
          </div>
          
          <div className="flex flex-col items-center justify-center space-y-6">
            {!preview ? (
               <label className="w-full flex-col items-center justify-center p-12 border-2 border-dashed border-indigo-200 dark:border-indigo-800/50 rounded-2xl cursor-pointer hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 hover:border-indigo-400 dark:hover:border-indigo-600 transition group">
                <UploadCloud className="w-12 h-12 text-indigo-300 dark:text-indigo-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 mx-auto mb-3 transition" />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400 block text-center">Click to browse or drag image here</span>
                <input type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
              </label>
            ) : (
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 group">
                <img src={preview} alt="Menu Preview" className="w-full max-h-80 object-cover opacity-90 group-hover:opacity-100 transition" />
                <label className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition">
                  <span className="bg-white dark:bg-slate-800 px-4 py-2 rounded-full font-medium text-sm text-slate-800 dark:text-slate-200 shadow-sm">Change Image</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              </div>
            )}
            
            {error && (
              <div className="w-full bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center text-sm font-medium">
                <AlertCircle className="w-5 h-5 mr-2" /> {error}
              </div>
            )}

            <button 
              onClick={handleAnalyze} 
              disabled={!selectedFile || loading}
              className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition flex justify-center items-center"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" /> Analyzing your macros & menu...
                </>
              ) : (
                'Generate Custom Plan'
              )}
            </button>
          </div>
        </section>

        {plan && (
          <section className="space-y-6">
             <div className="flex items-center justify-between">
                <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Your Tailored 7-Day Plan</h2>
                <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-800">
                   Target: {userProfile?.targetStats?.dailyCalories} kcal/day
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plan.map((dayPlan, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none overflow-hidden flex flex-col h-full hover:shadow-md transition">
                    
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100">{dayPlan.day}</h3>
                      {dayPlan.targetHit ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                      )}
                    </div>

                    <div className="p-4 flex-grow space-y-4">
                       <ul className="space-y-3">
                         {dayPlan.meals.map((meal, mIdx) => (
                           <li key={mIdx} className="flex flex-col">
                             <div className="flex items-center justify-between">
                               <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{meal.type}</span>
                               <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{meal.estimatedCalories} kcal</span>
                             </div>
                             <div className="flex items-start mt-1">
                                <Utensils className="w-4 h-4 text-slate-300 dark:text-slate-600 mt-0.5 mr-2 flex-shrink-0" />
                                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{meal.food}</span>
                             </div>
                           </li>
                         ))}
                       </ul>

                       {dayPlan.supplementarySuggestions?.length > 0 && (
                         <div className="mt-4 pt-4 border-t border-indigo-50 dark:border-slate-700">
                           <h4 className="text-xs font-bold uppercase text-indigo-500 dark:text-indigo-400 mb-2 flex items-center">
                             <PlusCircle className="w-3 h-3 mr-1" /> Add-ons to Hit Goal
                           </h4>
                           <ul className="space-y-2">
                             {dayPlan.supplementarySuggestions.map((add, addIdx) => (
                               <li key={addIdx} className="bg-indigo-50 dark:bg-indigo-500/10 rounded-lg p-3 border border-indigo-100 dark:border-indigo-500/20">
                                 <div className="flex justify-between items-start mb-1">
                                   <span className="text-sm font-bold text-indigo-900 dark:text-indigo-200 leading-tight">{add.food}</span>
                                   <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded shadow-sm">
                                      {add.estimatedCalories} kcal
                                   </span>
                                 </div>
                                 <p className="text-xs text-indigo-700/80 dark:text-indigo-300/80">{add.reason}</p>
                               </li>
                             ))}
                           </ul>
                         </div>
                       )}
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/80 p-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                       <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Est.</span>
                       <span className={`font-bold ${dayPlan.totalEstimatedCalories >= userProfile?.targetStats?.dailyCalories ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                         {dayPlan.totalEstimatedCalories} kcal
                       </span>
                    </div>
                  </div>
                ))}
             </div>
          </section>
        )}
        
      </main>
    </div>
  );
}
