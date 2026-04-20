export function calculateBMR(weight, height, age, gender) {
  if (gender === 'male') {
    return (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    return (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }
}

export function calculateTDEE(bmr, activityLevel) {
  const multipliers = {
    sedentary: 1.2,
    lightlyActive: 1.375,
    moderatelyActive: 1.55,
    veryActive: 1.725,
    extraActive: 1.9
  };
  return bmr * (multipliers[activityLevel] || 1.2);
}

export function calculateTargets(profile) {
  const { weight, targetWeight, height, age, gender, activityLevel, targetWeeks } = profile;
  
  const bmr = calculateBMR(weight, height, age, gender);
  const tdee = calculateTDEE(bmr, activityLevel);
  
  const weightDiff = weight - targetWeight;
  const totalCaloriesToLose = weightDiff * 7700;
  const dailyDeficit = totalCaloriesToLose / (targetWeeks * 7);

  let suggestedCalories = tdee - dailyDeficit;

  if (gender === 'male' && suggestedCalories < 1500) suggestedCalories = 1500;
  if (gender === 'female' && suggestedCalories < 1200) suggestedCalories = 1200;

  const proteinGrams = Math.round(weight * 2.2);
  const proteinCalories = proteinGrams * 4;

  const fatCalories = suggestedCalories * 0.25;
  const fatGrams = Math.round(fatCalories / 9);

  const carbCalories = suggestedCalories - proteinCalories - fatCalories;
  const carbGrams = Math.max(Math.round(carbCalories / 4), 30);

  const finalCalories = Math.round((proteinGrams * 4) + (fatGrams * 9) + (carbGrams * 4));

  return {
    tdee: Math.round(tdee),
    dailyCalories: finalCalories,
    macros: {
      protein: proteinGrams,
      fat: fatGrams,
      carbs: carbGrams
    }
  };
}
