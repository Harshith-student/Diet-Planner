import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCheckins } from '../hooks/useCheckins';
import { useTheme } from '../context/ThemeContext';
import { 
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { CheckCircle, Circle, LogOut, Activity, Flame, Droplets, Dumbbell, Sparkles, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { userProfile, logout } = useAuth();
  const { dailyData, toggleCheckin, loading } = useCheckins(userProfile?.id);
  const { isDarkMode, toggleTheme } = useTheme();

  if (!userProfile?.targetStats) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const stats = userProfile.targetStats;

  const chartData = [
    { name: 'Mon', calories: stats.dailyCalories + 150, target: stats.dailyCalories },
    { name: 'Tue', calories: stats.dailyCalories - 50, target: stats.dailyCalories },
    { name: 'Wed', calories: stats.dailyCalories + 300, target: stats.dailyCalories },
    { name: 'Thu', calories: stats.dailyCalories - 100, target: stats.dailyCalories },
    { name: 'Fri', calories: stats.dailyCalories, target: stats.dailyCalories },
    { name: 'Sat', calories: stats.dailyCalories + 500, target: stats.dailyCalories },
    { name: 'Sun', calories: dailyData && dailyData.caloriesMet ? stats.dailyCalories : 0, target: stats.dailyCalories },
  ];

  const tasks = [
    { key: 'caloriesMet', label: 'Stayed under calorie limit', icon: Flame, color: 'text-orange-500' },
    { key: 'proteinMet', label: 'Hit protein goal', icon: Activity, color: 'text-red-500' },
    { key: 'waterMet', label: 'Drank 2.5L water', icon: Droplets, color: 'text-blue-500' },
    { key: 'workoutMet', label: 'Completed 30m activity', icon: Dumbbell, color: 'text-purple-500' }
  ];

  return (
    <div className="min-h-screen pb-12 transition-colors duration-300">
      
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50 w-full transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Activity className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Diet Planner</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={logout} className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition py-2 px-3 rounded-xl hover:bg-red-50 dark:hover:bg-slate-700">
              <LogOut className="w-5 h-5" />
              <span className="font-medium hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-1 space-y-8">

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 hover:shadow-lg transition duration-300">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Your Daily Targets</h2>
            <div className="text-5xl font-extrabold text-primary mb-2 flex items-baseline">
              {stats.dailyCalories} <span className="text-lg text-slate-400 dark:text-slate-500 font-medium ml-2">kcal</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Total Daily Energy Expenditure: {stats.tdee} kcal</p>
            
            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-700 pt-6">
              <div className="text-center group">
                <div className="text-xl font-bold text-slate-700 dark:text-slate-200 group-hover:text-red-500 transition">{stats.macros.protein}g</div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase mt-1">Protein</div>
              </div>
              <div className="text-center border-l border-r border-slate-100 dark:border-slate-700 group">
                <div className="text-xl font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-500 transition">{stats.macros.carbs}g</div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase mt-1">Carbs</div>
              </div>
              <div className="text-center group">
                <div className="text-xl font-bold text-slate-700 dark:text-slate-200 group-hover:text-orange-500 transition">{stats.macros.fat}g</div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase mt-1">Fat</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-tr from-indigo-600 to-indigo-500 rounded-2xl p-6 shadow-md border border-indigo-400/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10 mix-blend-overlay group-hover:scale-125 transition-transform duration-700 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-lg font-bold text-white mb-2 flex items-center">
                 <Sparkles className="w-5 h-5 mr-2 text-indigo-100" /> AI Menu Scanner
              </h2>
              <p className="text-indigo-100 text-sm mb-4">
                 Upload your weekly food menu as an image. I'll perfectly portion it to meet your macros and suggest what else you need to eat!
              </p>
              <Link to="/planner" className="inline-block bg-white text-indigo-600 font-bold px-4 py-2 rounded-xl text-sm shadow hover:bg-slate-50 transition">
                 Scan Menu
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Today's Tracker</h2>
            {loading || !dailyData ? (
              <div className="animate-pulse space-y-4">
                {[1,2,3,4].map(i => <div key={i} className="h-14 bg-slate-100 dark:bg-slate-700 rounded-xl w-full"></div>)}
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.map(task => {
                  const Icon = task.icon;
                  const isMet = dailyData[task.key];
                  return (
                    <button 
                      key={task.key}
                      onClick={() => toggleCheckin(task.key, !isMet)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 ${isMet ? 'border-primary bg-primary/5 dark:bg-primary/20 shadow-inner scale-100' : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-200 dark:hover:border-slate-600 hover:scale-[1.02]'}`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-5 h-5 ${task.color} transition-opacity duration-300 ${isMet ? 'opacity-100' : 'opacity-40'}`} />
                        <span className={`font-medium transition-colors ${isMet ? 'text-primary dark:text-blue-400' : 'text-slate-600 dark:text-slate-300'}`}>
                          {task.label}
                        </span>
                      </div>
                      {isMet ? (
                        <CheckCircle className="w-6 h-6 text-primary transition-transform origin-center scale-100" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 transition-transform origin-center hover:text-slate-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 lg:p-8 shadow-md shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center">
               Weekly Calorie Overview
            </h2>
            <div className="h-80 w-full font-sans">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13}} />
                  <Tooltip 
                    cursor={{fill: isDarkMode ? '#1e293b' : '#f8fafc'}}
                    contentStyle={{backgroundColor: isDarkMode ? '#1e293b' : 'white', borderRadius: '12px', borderColor: isDarkMode ? '#475569' : '#e2e8f0', color: isDarkMode ? 'white' : 'black'}}
                  />
                  <Bar dataKey="calories" radius={[6, 6, 0, 0]} maxBarSize={50} animationDuration={1000}>
                    {
                      chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.calories > entry.target ? '#f43f5e' : '#10b981'} className="hover:opacity-80 transition-opacity" />
                      ))
                    }
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex justify-center space-x-8 text-sm">
              <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-700/50 px-3 py-1.5 rounded-full">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm"></div>
                <span className="text-slate-600 dark:text-slate-300 font-medium">On Target</span>
              </div>
              <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-700/50 px-3 py-1.5 rounded-full">
                <div className="w-3 h-3 rounded-full bg-rose-500 shadow-sm"></div>
                <span className="text-slate-600 dark:text-slate-300 font-medium">Over Limit</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-primary via-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-5 mix-blend-overlay group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
             <div className="absolute bottom-0 right-10 w-32 h-32 rounded-full border-4 border-white opacity-10 pointer-events-none"></div>
             
             <div className="relative z-10 space-y-4">
              <h3 className="text-3xl font-extrabold tracking-tight">You're doing great, {userProfile?.name}!</h3>
              <p className="text-blue-100 max-w-lg text-lg leading-relaxed">
                Consistency is the hardest part. You have <strong className="text-white bg-white/20 px-2 py-0.5 rounded">{userProfile?.targetWeeks} weeks</strong> to reach your goal of <strong className="text-white bg-white/20 px-2 py-0.5 rounded">{userProfile?.targetWeight}kg</strong>. Keep hitting those daily targets!
              </p>
             </div>
          </div>
        </div>

      </main>
    </div>
  );
}
