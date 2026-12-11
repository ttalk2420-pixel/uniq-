// ===== EDIT THIS FILE: your real campus counters =====
// lat/lng: right-click the shop in Google Maps and copy the coordinates. avg = minutes to serve one person.
// upi: the shop's real UPI ID (students pay this). items: [name, price in rupees].
(function(r){
const V=[
 {id:1,name:"Main Canteen",cat:"Food court",lat:13.0312,lng:77.5652,avg:3,upi:"maincanteen@upi",open:true,walk:0,items:[["Masala dosa",45],["Veg meals",70],["Filter coffee",15],["Samosa (2)",30]]},
 {id:2,name:"Food Court - Block B",cat:"Food court",lat:13.0305,lng:77.5643,avg:3,upi:"foodcourtb@upi",open:true,walk:0,items:[["Veg biryani",80],["Chaat plate",40],["Fresh juice",35]]},
 {id:3,name:"Gate Restaurant",cat:"Restaurant",lat:13.0326,lng:77.5665,avg:8,upi:"gaterestaurant@upi",open:true,walk:0,items:[["Paneer butter masala + roti",150],["Chicken biryani",180],["Thali",130]]},
 {id:4,name:"Campus Cafe",cat:"Restaurant",lat:13.0299,lng:77.5636,avg:5,upi:"campuscafe@upi",open:true,walk:0,items:[["Cold coffee",70],["Veg sandwich",60],["Pasta",110]]},
 {id:5,name:"Campus Health Centre",cat:"Medical",lat:13.0314,lng:77.5640,avg:7,upi:"health@upi",open:true,walk:0,items:[["Doctor consultation token",0],["First aid / dressing",30]]},
 {id:6,name:"Student Pharmacy",cat:"Medical",lat:13.0322,lng:77.5658,avg:3,upi:"pharmacy@upi",open:true,walk:0,items:[["Prescription pickup",0],["Pain-relief strip",25],["ORS sachet",20]]},
 {id:7,name:"Campus Stationery",cat:"Stationery",lat:13.0308,lng:77.5647,avg:2,upi:"stationery@upi",open:true,walk:0,items:[["Record book",60],["Pen pack (5)",50],["Graph sheets (10)",30]]},
 {id:8,name:"Print & Xerox - Library",cat:"Print & Xerox",lat:13.0311,lng:77.5645,avg:2,upi:"xerox1@upi",open:true,walk:0,items:[["B/W print (per page)",2],["Colour print (per page)",8],["Xerox (per page)",1],["Spiral binding",40]]},
 {id:9,name:"Xerox & Binding - Gate 2",cat:"Print & Xerox",lat:13.0332,lng:77.5672,avg:2,upi:"xerox2@upi",open:true,walk:0,items:[["B/W print (per page)",2],["Xerox (per page)",1],["Lamination",25]]}
];
r.UNIQ_VENDORS=V;if(typeof module!="undefined")module.exports=V;
})(typeof window!="undefined"?window:globalThis);
