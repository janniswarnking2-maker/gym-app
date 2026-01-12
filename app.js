const workouts = {
  Push: ["Brustpresse", "Schrägbankdrücken", "Seitheben", "Trizepsdrücken"],
  Pull: ["Latzug", "Rudern", "Face Pulls", "Bizepscurls"],
  Legs: ["Beinpresse", "Beinbeuger", "Beinstrecker", "Wadenheben"]
};

function showTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.add('hidden'));
  document.getElementById(tab).classList.remove('hidden');
}

document.getElementById("daySelect").addEventListener("change", loadExercises);
window.onload = loadExercises;

function loadExercises() {
  const day = document.getElementById("daySelect").value;
  const list = document.getElementById("exerciseList");
  list.innerHTML = "";

  workouts[day].forEach(ex => {
    list.innerHTML += `
      <div class="exercise">
        <strong>${ex}</strong><br>
        Gewicht: <input type="number" id="${ex}-w">
        Wdh: <input type="number" id="${ex}-r">
      </div>
    `;
  });
}

function saveWorkout() {
  const day = document.getElementById("daySelect").value;
  const date = new Date().toLocaleDateString();
  const data = { day, date, exercises: [] };

  workouts[day].forEach(ex => {
    data.exercises.push({
      name: ex,
      weight: document.getElementById(`${ex}-w`).value,
      reps: document.getElementById(`${ex}-r`).value
    });
  });

  let history = JSON.parse(localStorage.getItem("workouts")) || [];
  history.push(data);
  localStorage.setItem("workouts", JSON.stringify(history));

  alert("Training gespeichert!");
  showProgress();
}
function saveNutrition() {
  const date = new Date().toLocaleDateString();
  const data = {
    date,
    calories: document.getElementById("calories").value,
    protein: document.getElementById("protein").value
  };

  let history = JSON.parse(localStorage.getItem("nutrition")) || [];
  history.push(data);
  localStorage.setItem("nutrition", JSON.stringify(history));

  updateGoalStatus();
  drawNutritionChart();

  alert("Ernährung gespeichert!");
}

function saveNutrition() {
  const date = new Date().toLocaleDateString();
  const data = {
    date,
    calories: document.getElementById("calories").value,
    protein: document.getElementById("protein").value
  };

  let history = JSON.parse(localStorage.getItem("nutrition")) || [];
  history.push(data);
  localStorage.setItem("nutrition", JSON.stringify(history));

  updateGoalStatus();
  drawNutritionChart();

  alert("Ernährung gespeichert!");
}


if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
function saveGoals() {
  const goals = {
    calories: document.getElementById("calorieGoal").value,
    protein: document.getElementById("proteinGoal").value
  };
  localStorage.setItem("goals", JSON.stringify(goals));
  alert("Ziele gespeichert!");
}

function loadGoals() {
  const goals = JSON.parse(localStorage.getItem("goals"));
  if (!goals) return;

  document.getElementById("calorieGoal").value = goals.calories;
  document.getElementById("proteinGoal").value = goals.protein;
}

function updateGoalStatus() {
  const goals = JSON.parse(localStorage.getItem("goals"));
  const nutrition = JSON.parse(localStorage.getItem("nutrition")) || [];
  if (!goals || nutrition.length === 0) return;

  const today = nutrition[nutrition.length - 1];
  document.getElementById("goalStatus").innerText =
    `Kalorien: ${today.calories}/${goals.calories} | Protein: ${today.protein}/${goals.protein}g`;
}

window.onload = () => {
  loadExercises();
  loadGoals();
  showProgress();
};
function drawNutritionChart() {
  const data = JSON.parse(localStorage.getItem("nutrition")) || [];
  if (data.length === 0) return;

  const labels = data.map(d => d.date);
  const calories = data.map(d => d.calories);
  const protein = data.map(d => d.protein);

  const ctx = document.getElementById("nutritionChart");
  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: "Kalorien", data: calories, borderWidth: 2 },
        { label: "Protein", data: protein, borderWidth: 2 }
      ]
    }
  });
}