const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const coachText = document.getElementById("coachText");
const output = document.getElementById("output");
const workoutSelect = document.getElementById("workout");
const animationBox = document.getElementById("animation");
const timerEl = document.getElementById("timer");
const mealPlanEl = document.getElementById("mealPlan");

let user = {};
let timerInterval;

function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  speechSynthesis.cancel();
  speechSynthesis.speak(msg);
}

function saveProfile() {
  user = {
    name: nameInput.value,
    age: +ageInput.value,
    height: +heightInput.value,
    weight: +weightInput.value
  };
  localStorage.setItem("user", JSON.stringify(user));
  coachText.innerText = `Welcome ${user.name}!`;
  speak(coachText.innerText);
  generateWeeklyMeals();
}

function calories() {
  return Math.round(user.weight * 24);
}

function macros(cal) {
  return {
    protein: Math.round(user.weight * 2),
    carbs: Math.round(cal * 0.5 / 4),
    fats: Math.round(cal * 0.25 / 9)
  };
}

function dailyDiet() {
  const cal = calories();
  const m = macros(cal);
  return `
Calories: ${cal} kcal

Protein: ${m.protein}g
Carbs: ${m.carbs}g
Fats: ${m.fats}g

Morning: Oats + eggs
Lunch: Rice + protein + veg
Evening: Fruit + nuts
Dinner: Light protein
Sleep: 10:30 PM
`;
}

function startWorkout() {
  if (!user.name) {
    alert("Save profile first");
    return;
  }

  const type = workoutSelect.value;
  animationBox.className = `animation ${type}`;
  animationBox.innerHTML = `<div class="arm"></div>`;

  const msg = {
    strength: "Heavy weights. Low reps.",
    hypertrophy: "8–12 reps. Muscle growth.",
    fatloss: "Fast circuits. Burn fat.",
    cardio: "Endurance & heart health."
  }[type];

  coachText.innerText = msg;
  speak(msg);
  output.innerText = dailyDiet();
}

function startTimer() {
  clearInterval(timerInterval);
  let time = 60;
  timerEl.innerText = time;

  timerInterval = setInterval(() => {
    time--;
    timerEl.innerText = time;
    if (time === 0) {
      clearInterval(timerInterval);
      speak("Rest complete. Start next set.");
    }
  }, 1000);
}

function generateWeeklyMeals() {
  mealPlanEl.innerText = `
Monday: Chicken + rice
Tuesday: Eggs + roti
Wednesday: Paneer + veggies
Thursday: Fish + rice
Friday: Chicken + salad
Saturday: Eggs + oats
Sunday: Light meals
`;
}
