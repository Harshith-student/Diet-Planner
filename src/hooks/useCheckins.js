import { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

export function useCheckins(userId) {
  const [dailyData, setDailyData] = useState(null);
  const [loading, setLoading] = useState(true);

  function getTodayString() { 
    return new Date().toISOString().split('T')[0]; 
  }

  useEffect(() => {
    if (!userId) return;
    fetchToday();
  }, [userId]);

  async function fetchToday() {
    try {
      const today = getTodayString();
      const docRef = doc(db, `users/${userId}/checkins`, today);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setDailyData(snap.data());
      } else {
        const defaultData = {
          date: today,
          caloriesMet: false,
          proteinMet: false,
          waterMet: false,
          workoutMet: false,
        };
        await setDoc(docRef, defaultData);
        setDailyData(defaultData);
      }
    } catch (e) {
      console.error(e);

      setDailyData({
        date: getTodayString(),
        caloriesMet: false,
        proteinMet: false,
        waterMet: false,
        workoutMet: false,
      });
    } finally {
      setLoading(false);
    }
  };

  async function toggleCheckin(field, value) {
    try {
      const today = getTodayString();
      const docRef = doc(db, `users/${userId}/checkins`, today);

      setDailyData(prev => ({ ...prev, [field]: value }));

      await updateDoc(docRef, { [field]: value });
    } catch(e) {
      console.error(e);

      setDailyData(prev => ({ ...prev, [field]: !value }));
    }
  };

  return { dailyData, loading, toggleCheckin };
}
