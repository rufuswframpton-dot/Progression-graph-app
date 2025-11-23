const exercisesEl = document.getElementById('exercise-list')

let exercises = [
    {
        name:'squat',
        weight: 100,
        previousWeight:95,
    },
    {
        name:'deadlift',
        weight: 110,
        previousWeight:95,
    },
    {
        name:'bench',
        weight: 100,
        previousWeight:95,
    }
]

let newDisplay = ''
for (i=0; i<exercises.length;i++){
    newDisplay += `
    <div class='exercise'>
        <h2>${exercises[i].name}</h2>
        <p>weight: ${exercises[i].weight}</p>
        <p>previous weight: ${exercises[i].previousWeight}</p>
    </div>
    `
}
exercisesEl.innerHTML = newDisplay