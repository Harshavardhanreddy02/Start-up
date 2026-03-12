const express = require("express")
const router = express.Router()

const mandiPrices = {

rice:[
{mandi:"Chennai",price:2100},
{mandi:"Nellore",price:2200},
{mandi:"Guntur",price:2150},
{mandi:"Vijayawada",price:2180},
{mandi:"Hyderabad",price:2220},
{mandi:"Kolkata",price:2050},
{mandi:"Bhubaneswar",price:2120},
{mandi:"Patna",price:2080}
],

wheat:[
{mandi:"Delhi",price:2400},
{mandi:"Punjab",price:2450},
{mandi:"Haryana",price:2380},
{mandi:"Lucknow",price:2350},
{mandi:"Kanpur",price:2320},
{mandi:"Jaipur",price:2410},
{mandi:"Indore",price:2390}
],

cotton:[
{mandi:"Warangal",price:6700},
{mandi:"Adilabad",price:6500},
{mandi:"Rajkot",price:6900},
{mandi:"Ahmedabad",price:6750},
{mandi:"Nagpur",price:6650},
{mandi:"Akola",price:6600}
],

maize:[
{mandi:"Davangere",price:1800},
{mandi:"Nizamabad",price:1750},
{mandi:"Belgaum",price:1820},
{mandi:"Indore",price:1780},
{mandi:"Raipur",price:1760}
],

onion:[
{mandi:"Lasalgaon",price:1500},
{mandi:"Nashik",price:1480},
{mandi:"Pune",price:1520},
{mandi:"Indore",price:1490},
{mandi:"Hyderabad",price:1510}
],

tomato:[
{mandi:"Kolar",price:1200},
{mandi:"Madurai",price:1180},
{mandi:"Pune",price:1250},
{mandi:"Hyderabad",price:1220},
{mandi:"Bangalore",price:1190}
]

}

router.get("/:crop",(req,res)=>{
const crop=req.params.crop
res.json(mandiPrices[crop])
})

module.exports = router