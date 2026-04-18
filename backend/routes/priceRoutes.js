const express = require("express")
const router = express.Router()

// Comprehensive mandi database with location details and contact information
const mandiPrices = {

rice:[
{mandi:"Chennai Koyambedu",price:2100,location:"Chennai, Tamil Nadu",contact:"044-25301234",distance:"0km"},
{mandi:"Nellore",price:2200,location:"Nellore, Andhra Pradesh",contact:"0861-2345678",distance:"175km"},
{mandi:"Guntur",price:2150,location:"Guntur, Andhra Pradesh",contact:"0863-2233445",distance:"285km"},
{mandi:"Vijayawada",price:2180,location:"Vijayawada, Andhra Pradesh",contact:"0866-2578910",distance:"275km"},
{mandi:"Hyderabad",price:2220,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"},
{mandi:"Kolkata",price:2050,location:"Kolkata, West Bengal",contact:"033-22443322",distance:"1660km"},
{mandi:"Bhubaneswar",price:2120,location:"Bhubaneswar, Odisha",contact:"0674-2567890",distance:"1225km"},
{mandi:"Patna",price:2080,location:"Patna, Bihar",contact:"0612-2345678",distance:"2100km"},
{mandi:"Bangalore",price:2250,location:"Bangalore, Karnataka",contact:"080-22861234",distance:"350km"}
],

wheat:[
{mandi:"Delhi",price:2400,location:"Delhi NCR",contact:"011-23456789",distance:"2200km"},
{mandi:"Ludhiana",price:2450,location:"Ludhiana, Punjab",contact:"0161-2468135",distance:"2400km"},
{mandi:"Karnal",price:2380,location:"Karnal, Haryana",contact:"0184-2267890",distance:"2100km"},
{mandi:"Lucknow",price:2350,location:"Lucknow, Uttar Pradesh",contact:"0522-2345678",distance:"1950km"},
{mandi:"Kanpur",price:2320,location:"Kanpur, Uttar Pradesh",contact:"0512-2567890",distance:"1800km"},
{mandi:"Jaipur",price:2410,location:"Jaipur, Rajasthan",contact:"0141-2345678",distance:"2350km"},
{mandi:"Indore",price:2390,location:"Indore, Madhya Pradesh",contact:"0731-2468135",distance:"1350km"},
{mandi:"Nagpur",price:2360,location:"Nagpur, Maharashtra",contact:"0712-2567890",distance:"850km"}
],

cotton:[
{mandi:"Warangal",price:6700,location:"Warangal, Telangana",contact:"0870-2468135",distance:"145km"},
{mandi:"Adilabad",price:6500,location:"Adilabad, Telangana",contact:"0873-2345678",distance:"275km"},
{mandi:"Rajkot",price:6900,location:"Rajkot, Gujarat",contact:"0281-2345678",distance:"1500km"},
{mandi:"Ahmedabad",price:6750,location:"Ahmedabad, Gujarat",contact:"079-23456789",distance:"1400km"},
{mandi:"Nagpur",price:6650,location:"Nagpur, Maharashtra",contact:"0712-2567890",distance:"850km"},
{mandi:"Akola",price:6600,location:"Akola, Maharashtra",contact:"0724-2345678",distance:"600km"},
{mandi:"Yavatmal",price:6550,location:"Yavatmal, Maharashtra",contact:"07232-234567",distance:"700km"}
],

maize:[
{mandi:"Davangere",price:1800,location:"Davangere, Karnataka",contact:"08192-234567",distance:"400km"},
{mandi:"Nizamabad",price:1750,location:"Nizamabad, Telangana",contact:"08462-234567",distance:"175km"},
{mandi:"Belgaum",price:1820,location:"Belgaum, Karnataka",contact:"0831-2345678",distance:"600km"},
{mandi:"Indore",price:1780,location:"Indore, Madhya Pradesh",contact:"0731-2468135",distance:"1350km"},
{mandi:"Raipur",price:1760,location:"Raipur, Chhattisgarh",contact:"0771-2345678",distance:"1100km"},
{mandi:"Hyderabad",price:1770,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"}
],

onion:[
{mandi:"Lasalgaon",price:1500,location:"Lasalgaon, Maharashtra",contact:"02422-234567",distance:"650km"},
{mandi:"Nashik",price:1480,location:"Nashik, Maharashtra",contact:"0253-2345678",distance:"1200km"},
{mandi:"Pune",price:1520,location:"Pune, Maharashtra",contact:"020-23456789",distance:"1150km"},
{mandi:"Indore",price:1490,location:"Indore, Madhya Pradesh",contact:"0731-2468135",distance:"1350km"},
{mandi:"Hyderabad",price:1510,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"},
{mandi:"Bangalore",price:1530,location:"Bangalore, Karnataka",contact:"080-22861234",distance:"350km"}
],

tomato:[
{mandi:"Kolar",price:1200,location:"Kolar, Karnataka",contact:"08153-234567",distance:"70km"},
{mandi:"Madurai",price:1180,location:"Madurai, Tamil Nadu",contact:"0452-2345678",distance:"460km"},
{mandi:"Pune",price:1250,location:"Pune, Maharashtra",contact:"020-23456789",distance:"1150km"},
{mandi:"Hyderabad",price:1220,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"},
{mandi:"Bangalore",price:1190,location:"Bangalore, Karnataka",contact:"080-22861234",distance:"350km"},
{mandi:"Chennai",price:1240,location:"Chennai, Tamil Nadu",contact:"044-25301234",distance:"0km"}
],

// Additional crops
pulses:[
{mandi:"Indore",price:4500,location:"Indore, Madhya Pradesh",contact:"0731-2468135",distance:"1350km"},
{mandi:"Hyderabad",price:4650,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"},
{mandi:"Bangalore",price:4700,location:"Bangalore, Karnataka",contact:"080-22861234",distance:"350km"},
{mandi:"Delhi",price:4550,location:"Delhi NCR",contact:"011-23456789",distance:"2200km"}
],

sugarcane:[
{mandi:"Coimbatore",price:3200,location:"Coimbatore, Tamil Nadu",contact:"0422-2345678",distance:"500km"},
{mandi:"Belgaum",price:3150,location:"Belgaum, Karnataka",contact:"0831-2345678",distance:"600km"},
{mandi:"Pune",price:3250,location:"Pune, Maharashtra",contact:"020-23456789",distance:"1150km"},
{mandi:"Hyderabad",price:3180,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"}
],

groundnut:[
{mandi:"Guntur",price:5500,location:"Guntur, Andhra Pradesh",contact:"0863-2233445",distance:"285km"},
{mandi:"Hyderabad",price:5600,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"},
{mandi:"Bangalore",price:5450,location:"Bangalore, Karnataka",contact:"080-22861234",distance:"350km"},
{mandi:"Ahmedabad",price:5650,location:"Ahmedabad, Gujarat",contact:"079-23456789",distance:"1400km"}
],

chilli:[
{mandi:"Guntur",price:8500,location:"Guntur, Andhra Pradesh",contact:"0863-2233445",distance:"285km"},
{mandi:"Warangal",price:8200,location:"Warangal, Telangana",contact:"0870-2468135",distance:"145km"},
{mandi:"Hyderabad",price:8400,location:"Hyderabad, Telangana",contact:"040-24681357",distance:"525km"},
{mandi:"Bangalore",price:8600,location:"Bangalore, Karnataka",contact:"080-22861234",distance:"350km"}
]

}

// Generate historical price data for trends
function generateHistoricalPrices(crop, days) {
    const currentPrices = mandiPrices[crop] || [];
    const historicalData = [];
    
    for (let i = days; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        const dayPrices = currentPrices.map(mandi => ({
            date: date.toISOString().split('T')[0],
            mandi: mandi.mandi,
            price: mandi.price + Math.floor((Math.random() - 0.5) * 200) // Add some variation
        }));
        
        historicalData.push(...dayPrices);
    }
    
    return historicalData;
}

// Generate seasonal price data
function generateSeasonalPrices(crop) {
    const currentPrices = mandiPrices[crop] || [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const seasonalData = [];
    
    months.forEach((month, index) => {
        const avgPrice = currentPrices.reduce((sum, m) => sum + m.price, 0) / currentPrices.length;
        const seasonalVariation = Math.sin((index / 12) * Math.PI * 2) * avgPrice * 0.3;
        
        currentPrices.forEach(mandi => {
            seasonalData.push({
                month: month,
                mandi: mandi.mandi,
                price: Math.round(avgPrice + seasonalVariation + (Math.random() - 0.5) * 100)
            });
        });
    });
    
    return seasonalData;
}

router.get("/:crop",(req,res)=>{
const crop=req.params.crop
res.json(mandiPrices[crop] || [])
})

router.get("/:crop/trend/:period",(req,res)=>{
const crop=req.params.crop
const period=req.params.period

let trendData;

switch(period) {
    case '7days':
        trendData = generateHistoricalPrices(crop, 7);
        break;
    case '30days':
        trendData = generateHistoricalPrices(crop, 30);
        break;
    case 'seasonal':
        trendData = generateSeasonalPrices(crop);
        break;
    default:
        trendData = generateHistoricalPrices(crop, 7);
}

res.json(trendData)
})

// Marketplace data storage (in-memory for demo)
const marketplaceListings = [
    {
        id: 1,
        farmerName: "Ramesh Kumar",
        crop: "rice",
        quantity: 50,
        expectedPrice: 2200,
        location: "Andhra Pradesh",
        contact: "9876543210",
        description: "Premium quality paddy, freshly harvested",
        postedDate: "2026-04-15"
    },
    {
        id: 2,
        farmerName: "Sita Devi",
        crop: "wheat",
        quantity: 100,
        expectedPrice: 2400,
        location: "Punjab",
        contact: "9876543211",
        description: "Organic wheat, good quality",
        postedDate: "2026-04-14"
    },
    {
        id: 3,
        farmerName: "Mohan Singh",
        crop: "cotton",
        quantity: 75,
        expectedPrice: 6500,
        location: "Maharashtra",
        contact: "9876543212",
        description: "Long staple cotton, ready for sale",
        postedDate: "2026-04-13"
    }
];

// Marketplace API endpoints
router.get("/",(req,res)=>{
    const { crop, search } = req.query;
    
    let filteredListings = marketplaceListings;
    
    // Filter by crop if specified
    if (crop) {
        filteredListings = filteredListings.filter(listing => listing.crop === crop);
    }
    
    // Filter by search term if specified
    if (search) {
        const searchTerm = search.toLowerCase();
        filteredListings = filteredListings.filter(listing => 
            listing.crop.toLowerCase().includes(searchTerm) ||
            listing.farmerName.toLowerCase().includes(searchTerm) ||
            listing.location.toLowerCase().includes(searchTerm) ||
            listing.description.toLowerCase().includes(searchTerm)
        );
    }
    
    res.json(filteredListings);
});

router.post("/",(req,res)=>{
    const { crop, quantity, expectedPrice, location, contact, description, farmerName } = req.body;
    
    const newListing = {
        id: marketplaceListings.length + 1,
        farmerName: farmerName || "Anonymous Farmer",
        crop,
        quantity: parseInt(quantity),
        expectedPrice: parseInt(expectedPrice),
        location,
        contact,
        description,
        postedDate: new Date().toISOString().split('T')[0]
    };
    
    marketplaceListings.push(newListing);
    
    res.json({ 
        success: true, 
        message: "Listing created successfully",
        listing: newListing 
    });
});

module.exports = router