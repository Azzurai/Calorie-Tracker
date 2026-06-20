// src/utils/calculations.js

/**
 * Calculates Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation.
 * 
 * @param {number} weight - Weight in kg
 * @param {number} height - Height in cm
 * @param {number} age - Age in years
 * @param {string} gender - 'male' or 'female'
 * @returns {number} BMR in calories
 */
export function calculateBMR(weight, height, age, gender) {
  if (!weight || !height || !age) return 0;
  
  let bmr = (10 * weight) + (6.25 * height) - (5 * age);
  
  if (gender === 'male') {
    bmr += 5;
  } else {
    bmr -= 161;
  }
  
  return bmr;
}

/**
 * Calculates Total Daily Energy Expenditure (TDEE).
 * 
 * @param {number} bmr - Basal Metabolic Rate
 * @param {number} activityLevel - Activity multiplier
 * @returns {number} TDEE in calories
 */
export function calculateTDEE(bmr, activityLevel = 1.2) {
  return bmr * activityLevel;
}

/**
 * Calculates the daily calorie goal for a weight loss deficit.
 * 
 * @param {number} tdee - Total Daily Energy Expenditure
 * @param {number} deficit - Calorie deficit (e.g., 500 for ~0.5kg loss per week)
 * @returns {number} Daily calorie goal
 */
export function calculateGoal(tdee, deficit = 500) {
  const goal = tdee - deficit;
  // Ensure the goal doesn't go below dangerous levels (1200 for women, 1500 for men usually, but let's set a hard minimum of 1200)
  return Math.max(goal, 1200);
}
