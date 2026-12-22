/**
Challenge: 

When the button is clicked, call out to the Bored API
(URL: https://apis.scrimba.com/bored/api/activity)
and replace the h4 with the activity from the API

*/

const btnNew = document.getElementById("btn-new")
const newAct = document.getElementById("activity")
const title = document.getElementById("title")
// fetch("https://apis.scrimba.com/bored/api/activity")
// .then(response => response.json())
// .then(data => btnNew.addEventListener("click"), () => {
//   newAct.textContent = data.activity
// })



btnNew.addEventListener("click", () => {
  fetch("https://apis.scrimba.com/bored/api/activity")
  .then(response => response.json())
  .then(data =>{
    newAct.textContent = data.activity
    title.textContent = "🦾Happy Bot🦾"
    document.body.classList.add("fun")
  })
})