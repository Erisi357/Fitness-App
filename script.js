const workout = {
    name: "Full Body Strength",
    exercises: [
        { name: "Barbell Squat", minutes: 10 },
        { name: "Bench Press", minutes: 10 },
        { name: "Bent-Over Row", minutes: 10 },
        { name: "Overhead Press", minutes: 10 },
        { name: "Plank", minutes: 5 }
    ]
};

const totalMinutes = workout.exercises.reduce(
    (total, exercise) => total + exercise.minutes,
    0
);

document.querySelector("#workout-name").textContent = workout.name;
document.querySelector("#workout-minutes").textContent = `${totalMinutes} min`;
document.querySelector("#workout-exercises").innerHTML = workout.exercises.map((exercise) => `<li>${exercise.name}</li>`).join("");
document.querySelector("#workout-summary").textContent =`${workout.exercises.length} exercises, ${totalMinutes} minutes total`;