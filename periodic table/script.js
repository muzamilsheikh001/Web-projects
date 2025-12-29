const elements = [

{n:1,s:"H",name:"Hydrogen",m:"1.008",c:"nonmetal",g:1},
{n:2,s:"He",name:"Helium",m:"4.0026",c:"noble",g:18},
{n:3,s:"Li",name:"Lithium",m:"6.94",c:"metal",g:1},
{n:4,s:"Be",name:"Beryllium",m:"9.0122",c:"metal",g:2},
{n:5,s:"B",name:"Boron",m:"10.81",c:"nonmetal",g:13},
{n:6,s:"C",name:"Carbon",m:"12.011",c:"nonmetal",g:14},
{n:7,s:"N",name:"Nitrogen",m:"14.007",c:"nonmetal",g:15},
{n:8,s:"O",name:"Oxygen",m:"15.999",c:"nonmetal",g:16},
{n:9,s:"F",name:"Fluorine",m:"18.998",c:"nonmetal",g:17},
{n:10,s:"Ne",name:"Neon",m:"20.18",c:"noble",g:18},
{n:11,s:"Na",name:"Sodium",m:"22.99",c:"metal",g:1},
{n:12,s:"Mg",name:"Magnesium",m:"24.305",c:"metal",g:2},
{n:13,s:"Al",name:"Aluminium",m:"26.982",c:"metal",g:13},
{n:14,s:"Si",name:"Silicon",m:"28.085",c:"nonmetal",g:14},
{n:15,s:"P",name:"Phosphorus",m:"30.974",c:"nonmetal",g:15},
{n:16,s:"S",name:"Sulfur",m:"32.06",c:"nonmetal",g:16},
{n:17,s:"Cl",name:"Chlorine",m:"35.45",c:"nonmetal",g:17},
{n:18,s:"Ar",name:"Argon",m:"39.948",c:"noble",g:18},
{n:19,s:"K",name:"Potassium",m:"39.098",c:"metal",g:1},
{n:20,s:"Ca",name:"Calcium",m:"40.078",c:"metal",g:2},
{n:21,s:"Sc",name:"Scandium",m:"44.956",c:"metal",g:3},
{n:22,s:"Ti",name:"Titanium",m:"47.867",c:"metal",g:4},
{n:23,s:"V",name:"Vanadium",m:"50.942",c:"metal",g:5},
{n:24,s:"Cr",name:"Chromium",m:"51.996",c:"metal",g:6},
{n:25,s:"Mn",name:"Manganese",m:"54.938",c:"metal",g:7},
{n:26,s:"Fe",name:"Iron",m:"55.845",c:"metal",g:8},
{n:27,s:"Co",name:"Cobalt",m:"58.933",c:"metal",g:9},
{n:28,s:"Ni",name:"Nickel",m:"58.693",c:"metal",g:10},
{n:29,s:"Cu",name:"Copper",m:"63.546",c:"metal",g:11},
{n:30,s:"Zn",name:"Zinc",m:"65.38",c:"metal",g:12},
{n:31,s:"Ga",name:"Gallium",m:"69.723",c:"metal",g:13},
{n:32,s:"Ge",name:"Germanium",m:"72.63",c:"nonmetal",g:14},
{n:33,s:"As",name:"Arsenic",m:"74.922",c:"nonmetal",g:15},
{n:34,s:"Se",name:"Selenium",m:"78.971",c:"nonmetal",g:16},
{n:35,s:"Br",name:"Bromine",m:"79.904",c:"nonmetal",g:17},
{n:36,s:"Kr",name:"Krypton",m:"83.798",c:"noble",g:18},
{n:37,s:"Rb",name:"Rubidium",m:"85.468",c:"metal",g:1},
{n:38,s:"Sr",name:"Strontium",m:"87.62",c:"metal",g:2},
{n:39,s:"Y",name:"Yttrium",m:"88.906",c:"metal",g:3},
{n:40,s:"Zr",name:"Zirconium",m:"91.224",c:"metal",g:4},
{n:41,s:"Nb",name:"Niobium",m:"92.906",c:"metal",g:5},
{n:42,s:"Mo",name:"Molybdenum",m:"95.95",c:"metal",g:6},
{n:43,s:"Tc",name:"Technetium",m:"98",c:"metal",g:7},
{n:44,s:"Ru",name:"Ruthenium",m:"101.07",c:"metal",g:8},
{n:45,s:"Rh",name:"Rhodium",m:"102.91",c:"metal",g:9},
{n:46,s:"Pd",name:"Palladium",m:"106.42",c:"metal",g:10},
{n:47,s:"Ag",name:"Silver",m:"107.87",c:"metal",g:11},
{n:48,s:"Cd",name:"Cadmium",m:"112.41",c:"metal",g:12},
{n:49,s:"In",name:"Indium",m:"114.82",c:"metal",g:13},
{n:50,s:"Sn",name:"Tin",m:"118.71",c:"metal",g:14},
{n:51,s:"Sb",name:"Antimony",m:"121.76",c:"nonmetal",g:15},
{n:52,s:"Te",name:"Tellurium",m:"127.6",c:"nonmetal",g:16},
{n:53,s:"I",name:"Iodine",m:"126.9",c:"nonmetal",g:17},
{n:54,s:"Xe",name:"Xenon",m:"131.29",c:"noble",g:18},
{n:55,s:"Cs",name:"Cesium",m:"132.91",c:"metal",g:1},
{n:56,s:"Ba",name:"Barium",m:"137.33",c:"metal",g:2},

/* Lanthanides 57–71 */
{n:57,s:"La",name:"Lanthanum",m:"138.91",c:"metal"},
{n:58,s:"Ce",name:"Cerium",m:"140.12",c:"metal"},
{n:59,s:"Pr",name:"Praseodymium",m:"140.91",c:"metal"},
{n:60,s:"Nd",name:"Neodymium",m:"144.24",c:"metal"},
{n:61,s:"Pm",name:"Promethium",m:"145",c:"metal"},
{n:62,s:"Sm",name:"Samarium",m:"150.36",c:"metal"},
{n:63,s:"Eu",name:"Europium",m:"151.96",c:"metal"},
{n:64,s:"Gd",name:"Gadolinium",m:"157.25",c:"metal"},
{n:65,s:"Tb",name:"Terbium",m:"158.93",c:"metal"},
{n:66,s:"Dy",name:"Dysprosium",m:"162.50",c:"metal"},
{n:67,s:"Ho",name:"Holmium",m:"164.93",c:"metal"},
{n:68,s:"Er",name:"Erbium",m:"167.26",c:"metal"},
{n:69,s:"Tm",name:"Thulium",m:"168.93",c:"metal"},
{n:70,s:"Yb",name:"Ytterbium",m:"173.05",c:"metal"},
{n:71,s:"Lu",name:"Lutetium",m:"174.97",c:"metal"},

/* Actinides 89–103 */
{n:89,s:"Ac",name:"Actinium",m:"227",c:"metal"},
{n:90,s:"Th",name:"Thorium",m:"232.04",c:"metal"},
{n:91,s:"Pa",name:"Protactinium",m:"231.04",c:"metal"},
{n:92,s:"U",name:"Uranium",m:"238.03",c:"metal"},
{n:93,s:"Np",name:"Neptunium",m:"237",c:"metal"},
{n:94,s:"Pu",name:"Plutonium",m:"244",c:"metal"},
{n:95,s:"Am",name:"Americium",m:"243",c:"metal"},
{n:96,s:"Cm",name:"Curium",m:"247",c:"metal"},
{n:97,s:"Bk",name:"Berkelium",m:"247",c:"metal"},
{n:98,s:"Cf",name:"Californium",m:"251",c:"metal"},
{n:99,s:"Es",name:"Einsteinium",m:"252",c:"metal"},
{n:100,s:"Fm",name:"Fermium",m:"257",c:"metal"},
{n:101,s:"Md",name:"Mendelevium",m:"258",c:"metal"},
{n:102,s:"No",name:"Nobelium",m:"259",c:"metal"},
{n:103,s:"Lr",name:"Lawrencium",m:"266",c:"metal"}
];

const main = document.getElementById("main-table");
const lanth = document.getElementById("lanthanides");
const act = document.getElementById("actinides");

elements.forEach(el => {
    const box = document.createElement("div");
    box.className = `element ${el.c}`;
    if (el.g) box.style.gridColumn = el.g;

    box.innerHTML = `
        <div class="atomic-number">${el.n}</div>
        <div class="symbol">${el.s}</div>
        <div class="name">${el.name}</div>
        <div class="mass">${el.m}</div>
    `;

    if (el.n >= 57 && el.n <= 71) lanth.appendChild(box);
    else if (el.n >= 89 && el.n <= 103) act.appendChild(box);
    else main.appendChild(box);
});
