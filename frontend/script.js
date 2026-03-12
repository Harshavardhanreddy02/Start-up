const API = "http://localhost:5000/api"

/* ---------------- REGISTER ---------------- */

async function register(){

try{

const name = document.getElementById("name").value
const email = document.getElementById("email").value
const password = document.getElementById("password").value

if(!name || !email || !password){
alert("Please fill all fields")
return
}

const res = await fetch(API+"/auth/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email,password})
})

const data = await res.json()

alert("Registration Successful")

window.location = "index.html"

}
catch(err){
alert("Registration failed")
}

}


/* ---------------- LOGIN ---------------- */

async function login(){

try{

const email = document.getElementById("email").value
const password = document.getElementById("password").value

const res = await fetch(API+"/auth/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})

const data = await res.json()

if(!data.token){
alert("Login failed")
return
}

localStorage.setItem("token",data.token)

alert("Login successful")

window.location = "dashboard.html"

}
catch(err){
alert("Server error")
}

}


/* ---------------- CHECK AUTH ---------------- */

function checkAuth(){

const token = localStorage.getItem("token")

if(!token){
window.location = "index.html"
}

}


/* ---------------- LOGOUT ---------------- */

function logout(){

localStorage.removeItem("token")

window.location = "index.html"

}


/* ---------------- GET PRICES ---------------- */

async function getPrices(){

const crop = document.getElementById("crop").value

const res = await fetch(API+"/prices/"+crop)

const data = await res.json()

const table = document.getElementById("priceTable")

table.innerHTML = `
<tr>
<th>Mandi</th>
<th>Price</th>
</tr>
`

let bestPrice = 0
let bestMandi = ""

data.forEach(item => {

if(item.price > bestPrice){
bestPrice = item.price
bestMandi = item.mandi
}

const row = document.createElement("tr")

row.innerHTML = `
<td>${item.mandi}</td>
<td>₹${item.price}</td>
`

table.appendChild(row)

})

/* BEST PRICE MESSAGE */

document.getElementById("bestPrice").innerText =
"Best Price: ₹"+bestPrice+" at "+bestMandi

/* PRICE CHART */

createChart(data)

}


/* ---------------- PRICE CHART ---------------- */

function createChart(data){

const labels = data.map(item => item.mandi)
const prices = data.map(item => item.price)

const ctx = document.getElementById("priceChart")

if(window.chart){
window.chart.destroy()
}

window.chart = new Chart(ctx,{
type:"bar",
data:{
labels:labels,
datasets:[{
label:"Mandi Price",
data:prices
}]
},
options:{
responsive:true
}
})

}