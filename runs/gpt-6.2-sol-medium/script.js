"use strict";

const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const words = {
  brand: ["رحلتي", "Rahlati"], history: ["رحلاتي", "My trips"],
  book: ["احجز رحلتك", "Book your ride"], from: ["الانطلاق", "Pickup"],
  to: ["الوصول", "Drop-off"], swap: ["بدّل النقطتين", "Swap locations"],
  time: ["وقت الرحلة", "Ride time"], vehicle: ["اختر السيارة", "Choose a car"],
  economy: ["اقتصادية", "Economy"], family: ["عائلية", "Family"], luxury: ["فاخرة", "Luxury"],
  promo: ["كود الخصم", "Promo code"], optional: ["اختياري", "Optional"],
  cost: ["التكلفة", "Fare"], distance: ["المسافة", "Distance"], duration: ["المدة", "Duration"],
  price: ["سعر الرحلة", "Ride fare"], discount: ["الخصم", "Discount"],
  tax: ["الضريبة (15%)", "Tax (15%)"], total: ["الإجمالي", "Total"],
  sar: ["ر.س", "SAR"], km: ["كم", "km"], min: ["د", "min"],
  start: ["ابدأ الرحلة", "Start ride"], moving: ["الرحلة جارية", "Ride in progress"],
  remaining: ["المتبقي", "Remaining"], close: ["إغلاق", "Close"],
  sum: ["مجموع المبالغ", "Total spent"], arrived: ["وصلت إلى وجهتك", "You’ve arrived"],
  rate: ["قيّم رحلتك", "Rate your ride"], save: ["حفظ الرحلة", "Save ride"],
  delete: ["حذف الرحلة", "Delete ride"], empty: ["لا توجد رحلات محفوظة بعد", "No saved rides yet"],
  map: ["خريطة المدينة", "City map"], plus: ["تكبير", "Zoom in"], minus: ["تصغير", "Zoom out"],
  fit: ["عرض الخريطة كاملة", "Fit map"], dark: ["الوضع الداكن", "Dark mode"],
  light: ["الوضع الفاتح", "Light mode"], choose: ["اختر وجهتك", "Select your destination"],
  invalid: ["كود الخصم غير صحيح", "Invalid promo code"],
  minimum: ["يتطلب الكود سعرًا لا يقل عن 40 ريالًا", "This code requires a fare of at least 40 SAR"],
  applied: ["تم تطبيق الخصم", "Discount applied"], missing: ["حدد وقت الرحلة", "Choose a ride time"],
  airport: ["المطار", "Airport"], train: ["محطة القطار", "Train station"],
  market: ["السوق", "Market"], mall: ["المول", "Mall"], hospital: ["المستشفى", "Hospital"],
  university: ["الجامعة", "University"], stadium: ["الاستاد", "Stadium"], beach: ["الشاطئ", "Beach"]
};

const icons = {
  history: 'M3 10a9 9 0 1 1 1 6M3 4v6h6M12 7v5l3 2',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  moon: 'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20',
  down: 'M6 9l6 6 6-6', swap: 'M7 20V4L3 8m4-4 4 4m6-4v16l-4-4m4 4 4-4',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  pin: 'M21 10Q21 16 12 23 3 16 3 10a9 9 0 1 1 18 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  ticket: 'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2',
  road: 'M3 21 8 3m8 0 5 18M12 3v3m0 4v4m0 4v3',
  arrow: 'M3 12h18m-7-7 7 7-7 7', fit: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M10 12h4m-2-2v4',
  delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  airport: 'M3 10l7 2 6-8q4-4 4 1l-4 8 5 6-2 1-7-4-4 4 1 2H7l-4-5 1-1 2 1 2-3-6-2z',
  train: 'M5 6Q5 2 12 2T19 6V15Q19 18 16 18H8Q5 18 5 15ZM5 10h14M8 14h1m6 0h1M8 18l-3 4m11-4 3 4',
  market: 'M4 3h16l2 6q-2 5-5 1-2 4-5 0-3 4-5 0-3 4-5-1zM4 12v9h16v-9M10 21v-6h4v6',
  mall: 'M5 7h14l2 14H3zM9 9V6a3 3 0 0 1 6 0v3',
  hospital: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  university: 'M1 9l11-6 11 6-11 5zM6 12v6q6 4 12 0v-6M22 10v7',
  stadium: 'M2 8q10-6 20 0v9q-10 6-20 0zM2 8q10 6 20 0M7 11v8m10-8v8M12 11v9',
  beach: 'M2 10Q7-1 18 5l4 9zM10 11l-3 9M2 21q3-3 6 0t6 0 6 0M10 11l5-7'
};
function icon(name) {
  const fill = ["hospital", "airport"].includes(name) ? "currentColor" : "none";
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
all("[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));

const vehicles = [
  ["economy", 1, "#2384f8", "M5 31L7 22 16 19 35 8Q41 5 59 7L78 19 96 22Q106 24 106 34L102 38H5Z"],
  ["family", 1.35, "#a4b5c9", "M4 33L6 13 15 6H58L79 18 99 20 106 26V36L101 39H6Z"],
  ["luxury", 1.8, "#303b4d", "M3 32L7 24 30 18Q49 1 66 9L83 19 99 22 107 29 105 37H5Z"]
];
function illustration([name, factor, color, shape]) {
  const windows = {
    economy: "M21 19L37 10H49V19ZM53 10H60L73 19H53Z",
    family: "M11 18L15 9H28V18ZM32 9H48V18H32ZM52 9H58L73 18H52Z",
    luxury: "M36 18Q47 9 55 10V18ZM59 10L64 11 77 18H59Z"
  };
  return `<svg viewBox="0 0 110 48" aria-hidden="true">
    <ellipse cx="55" cy="42" rx="52" ry="3" fill="#0c1e3820"/>
    <path fill="${color}" d="${shape}"/>
    <path fill="#192b42" d="${windows[name]}"/>
    <path d="M6 26H98L70 29H17Z" fill="#fff" opacity=".2"/>
    <path d="M5 34H105V37H5Z" fill="#132039" opacity=".45"/>
    <path d="M5 24H14L10 29H5Z" fill="#ff5a54"/>
    <path d="M94 24L103 26 105 30 98 29Z" fill="#fff"/>
    <path d="M53 22h6M32 22h6" stroke="#fff" opacity=".65" stroke-width="1.5"/>
    ${[23, 86].map(x => `<g transform="translate(${x} 36)"><circle r="9" fill="#192335"/><circle r="6" fill="#a2afbb"/><path d="M-5 0H5M0-5V5M-4-4L4 4M4-4L-4 4" stroke="#435065" stroke-width="1.4"/><circle r="2" fill="#e5eaf1"/></g>`).join("")}
  </svg>`;
}
$("vehicles").innerHTML = vehicles.map((v, i) => `<label class="vehicle">
  <input type="radio" name="vehicle" value="${i}" ${i === 0 ? "checked" : ""}>
  ${illustration(v)}<span data-t="${v[0]}"></span></label>`).join("");

const places = [
  ["airport", 2, 3], ["train", 10, 5], ["market", 11, 6], ["mall", 17, 3],
  ["hospital", 5, 10], ["university", 14, 11], ["stadium", 18, 16], ["beach", 7, 18]
];
const points = places.map(([, x, y]) => [50 * x, 50 * y]);
const from = $("from"), to = $("to");
for (const select of [from, to]) {
  places.forEach(([name], index) => {
    const option = new Option("", index);
    option.dataset.t = name;
    select.add(option);
  });
}
from.value = 0;
to.value = 6;
const markers = places.map(([name, x, y], index) => {
  const button = document.createElement("button");
  button.className = "mark";
  button.style.left = x * 5 + "%";
  button.style.top = y * 5 + "%";
  button.innerHTML = `<span class="pin"><i>${icon(name)}</i></span><span class="name" data-t="${name}"></span>`;
  button.onclick = () => pick(index);
  $("markers").append(button);
  return button;
});

// Each successive pair is both a visible street segment and a graph edge.
const streets = [
  [[0, 94], points[0], [238, 223], [322, 320], [425, 379], [510, 476], [630, 518], points[5], [781, 661], points[6], [1000, 830]],
  [[159, 0], points[0], [78, 248], [0, 275]],
  [[238, 223], [342, 201], points[1], points[2], [630, 318], [714, 274], [780, 188], points[3], [1000, 110]],
  [[465, 0], [437, 141], points[1], [425, 379], [360, 465], points[4], [230, 655], [292, 802], points[7]],
  [[0, 544], [137, 483], points[4], [360, 465], [510, 476], points[2]],
  [[322, 320], [226, 373], [137, 483], [115, 620], [0, 658]],
  [[714, 274], [759, 430], points[5], [649, 667], [480, 760], [292, 802], [173, 821], [0, 763]],
  [[1000, 419], [915, 447], [759, 430], [630, 518]],
  [[0, 597], [115, 620], [230, 655], [365, 757], [480, 760], [537, 865], [560, 923]],
  [[360, 465], [474, 594], [480, 760]],
  [[474, 594], [649, 667], [781, 661], [941, 637], [1000, 599]],
  [[941, 637], points[6], [828, 880], [766, 895]],
  [[780, 188], [714, 116], [666, 0]],
  [[850, 0], points[3], [897, 251], [915, 447], [941, 637]],
  [[173, 821], [214, 871], points[7], [461, 913], [560, 923], [675, 862], [766, 895], [828, 880], [1000, 862]]
];
const graph = new Map();
function connect(a, b) {
  const key = a.join(",");
  if (!graph.has(key)) graph.set(key, []);
  graph.get(key).push([b.join(","), Math.hypot(a[0] - b[0], a[1] - b[1])]);
}
for (const street of streets) {
  for (let i = 1; i < street.length; i++) {
    connect(street[i - 1], street[i]);
    connect(street[i], street[i - 1]);
  }
}
function shortestPath(start, end) {
  const costs = new Map([[start, 0]]);
  const previous = new Map();
  const pending = new Set(graph.keys());
  while (pending.size) {
    let current;
    for (const key of pending) {
      if (current === undefined || (costs.get(key) ?? Infinity) < (costs.get(current) ?? Infinity)) current = key;
    }
    if (current === end) break;
    pending.delete(current);
    for (const [next, length] of graph.get(current)) {
      const cost = costs.get(current) + length;
      if (cost < (costs.get(next) ?? Infinity)) {
        costs.set(next, cost);
        previous.set(next, current);
      }
    }
  }
  const path = [];
  for (let key = end; key; key = previous.get(key)) path.unshift(key.split(",").map(Number));
  return path;
}
const pathData = line => "M" + line.map(point => point.join(",")).join("L");
const roads = streets.map(pathData).join("");
$("roads").innerHTML = `<path d="${roads}" stroke="var(--edge)" stroke-width="19"/>
  <path d="${roads}" stroke="var(--road)" stroke-width="15"/>`;
const districts = [
  ["M0 0H465L437 141 342 201 238 223 0 94Z", 21],
  ["M0 275L78 248 238 223 322 320 226 373 137 483 0 544Z", -28],
  ["M137 483L226 373 322 320 425 379 360 465 250 500Z", 31],
  ["M0 544L137 483 115 620 0 658Z", -20],
  ["M230 655L250 500 360 465 474 594 480 760 365 757Z", 15],
  ["M500 250L437 141 465 0H666L714 116 780 188 714 274 630 318 550 300Z", -18],
  ["M850 0H1000V419L915 447 897 251 850 150Z", 12],
  ["M550 300L630 318 714 274 759 430 630 518 510 476Z", 29],
  ["M510 476L630 518 700 550 649 667 474 594Z", -23],
  ["M759 430L915 447 941 637 781 661 700 550Z", 13],
  ["M649 667L781 661 900 800 828 880 766 895 675 862 560 923 480 760Z", -26],
  ["M941 637L1000 599V862L828 880 900 800Z", 32],
  ["M0 658L115 620 230 655 292 802 173 821 0 763Z", -11]
];
$("districts").innerHTML = districts.map(([d, angle], i) => `<pattern id="grid${i}" href="#blocks" patternTransform="rotate(${angle})"/>
  <path d="${d}" fill="url(#grid${i})"/>`).join("");

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    $("hint").textContent = lang ? "Storage unavailable" : "التخزين غير متاح";
  }
}
let lang = read("rahlati-lang", 0);
let dark = read("rahlati-dark", false);
let trips = read("rahlati-trips", []);
let pickingDestination = false;
let running = false;
let route, fare, completed;
const t = key => words[key][lang];
const place = index => t(places[index][0]);
const money = value => value.toFixed(2) + " " + t("sar");
const distanceText = value => value.toFixed(1) + " " + t("km");
const durationText = value => value + " " + t("min");

function calculate(a, b, vehicle, time, code) {
  const distance = Math.round(Math.hypot(a[1] - b[1], a[2] - b[2]) * 13) / 10;
  const duration = Math.ceil(distance * 2.4);
  const [hours, minutes] = time.split(":").map(Number);
  const minute = hours * 60 + minutes;
  const peak = (minute >= 420 && minute < 540) || (minute >= 960 && minute < 1140);
  const price = Math.max(20, (8 + 2.5 * distance + 0.4 * duration) * vehicles[vehicle][1] * (peak ? 1.25 : 1));
  let discount = 0, message = "";
  switch (code.trim().toUpperCase()) {
    case "": break;
    case "RAHLA10":
      discount = Math.min(price * 0.1, 15);
      break;
    case "WELCOME":
      if (price >= 40) discount = 12;
      else message = "minimum";
      break;
    default: message = "invalid";
  }
  const net = price - discount;
  const tax = net * 0.15;
  return { distance, duration, price, discount, tax, total: net + tax, message };
}

function updateFare() {
  const time = $("time").value;
  const vehicle = Number(document.querySelector("[name=vehicle]:checked").value);
  fare = calculate(places[from.value], places[to.value], vehicle, time, $("code").value);
  $("start").disabled = !time;
  $("distance").textContent = distanceText(fare.distance);
  $("duration").textContent = durationText(fare.duration);
  for (const key of ["price", "discount", "tax", "total"]) {
    $(key).textContent = time ? money(fare[key]) : "—";
  }
  $("discount").classList.toggle("active", !!fare.discount);
  const message = !time ? "missing" : fare.discount ? "applied" : fare.message;
  $("feedback").textContent = message ? t(message) : "";
  $("feedback").classList.toggle("valid", message === "applied");
}
function updateRoute() {
  for (const select of [from, to]) {
    const opposite = select === from ? to : from;
    for (const option of select.options) option.disabled = option.value === opposite.value;
  }
  markers.forEach((marker, i) => {
    const start = i === from.selectedIndex;
    const end = i === to.selectedIndex;
    marker.classList.toggle("selected", start || end);
    marker.classList.toggle("destination", end);
    marker.setAttribute("aria-label", (start ? t("from") + " " : end ? t("to") + " " : "") + place(i));
  });
  $("hint").textContent = pickingDestination ? t("choose") : "";
  route = shortestPath(points[from.value].join(","), points[to.value].join(","));
  $("route").setAttribute("d", pathData(route));
  $("routeShadow").setAttribute("d", pathData(route));
  updateFare();
}
function pick(index) {
  if (running) return;
  if (pickingDestination) {
    if (index === from.selectedIndex) return;
    to.value = index;
  } else {
    if (index === to.selectedIndex) to.value = from.value;
    from.value = index;
  }
  pickingDestination = !pickingDestination;
  updateRoute();
}
for (const select of [from, to]) {
  select.onchange = () => {
    pickingDestination = false;
    updateRoute();
  };
}
$("swap").onclick = () => {
  [from.value, to.value] = [to.value, from.value];
  pickingDestination = false;
  updateRoute();
};
$("options").oninput = event => {
  if (event.target !== from && event.target !== to) updateFare();
};

const map = document.querySelector(".map");
let zoom = 1, offsetX = 0, offsetY = 0;
function positionMap() {
  const width = map.clientWidth, height = map.clientHeight;
  offsetX = Math.max(width * (1 - zoom), Math.min(offsetX, 0));
  offsetY = Math.max(height * (1 - zoom), Math.min(offsetY, 0));
  $("city").style.transformOrigin = "0 0";
  $("city").style.transform = `translate(${offsetX}px,${offsetY}px) scale(${zoom})`;
  for (const marker of markers) marker.style.scale = 1 / zoom;
  $("car").style.scale = 1 / zoom;
  $("scale").style.setProperty("--scale", width * zoom / 10 + "px");
  $("scale").textContent = "2 " + t("km");
  $("plus").disabled = zoom >= 2;
  $("minus").disabled = zoom <= 1;
}
function changeZoom(next) {
  const ratio = next / zoom;
  offsetX = (offsetX - map.clientWidth / 2) * ratio + map.clientWidth / 2;
  offsetY = (offsetY - map.clientHeight / 2) * ratio + map.clientHeight / 2;
  zoom = next;
  positionMap();
}
$("plus").onclick = () => changeZoom(zoom + 0.5);
$("minus").onclick = () => changeZoom(zoom - 0.5);
$("fit").onclick = () => changeZoom(1);
new ResizeObserver(positionMap).observe(map);
let drag;
map.onpointerdown = event => {
  if (zoom === 1 || event.target.closest("button")) return;
  map.setPointerCapture(event.pointerId);
  drag = [event.clientX - offsetX, event.clientY - offsetY];
};
map.onpointermove = event => {
  if (!drag) return;
  offsetX = event.clientX - drag[0];
  offsetY = event.clientY - drag[1];
  positionMap();
};
map.onlostpointercapture = () => drag = null;
map.onkeydown = event => {
  const delta = { ArrowRight: [-50, 0], ArrowLeft: [50, 0], ArrowDown: [0, -50], ArrowUp: [0, 50] }[event.key];
  if (!delta || zoom === 1) return;
  event.preventDefault();
  offsetX += delta[0];
  offsetY += delta[1];
  positionMap();
};
markers.forEach((marker, i) => {
  marker.onfocus = () => {
    if (zoom === 1) return;
    const [x, y] = points[i];
    offsetX = map.clientWidth * (0.5 - x * zoom / 1000);
    offsetY = map.clientHeight * (0.5 - y * zoom / 1000);
    positionMap();
  };
});

function applyLanguage() {
  document.documentElement.lang = lang ? "en" : "ar";
  document.documentElement.dir = lang ? "ltr" : "rtl";
  document.title = t("brand");
  $("language").lastElementChild.textContent = lang ? "عربي" : "EN";
  $("code").placeholder = t("optional");
  all("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  all("[data-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.label)));
  updateTheme();
  updateRoute();
  positionMap();
}
function updateTheme() {
  document.documentElement.classList.toggle("dark", dark);
  $("theme").innerHTML = "<i>" + icon(dark ? "sun" : "moon") + "</i>";
  $("theme").setAttribute("aria-label", t(dark ? "light" : "dark"));
}
$("language").onclick = () => {
  lang = 1 - lang;
  store("rahlati-lang", lang);
  applyLanguage();
};
$("theme").onclick = () => {
  dark = !dark;
  store("rahlati-dark", dark);
  updateTheme();
};

function tripDetails(trip) {
  const heading = `${place(trip.from)} <i class="direction">${icon("arrow")}</i> ${place(trip.to)}`;
  const details = [t(vehicles[trip.vehicle][0]), trip.time, distanceText(trip.distance), durationText(trip.duration)];
  return `<div class="row"><b>${heading}</b></div><small>${details.join(" · ")}</small>`;
}
function renderTrips() {
  const list = $("list");
  list.replaceChildren();
  if (!trips.length) list.textContent = t("empty");
  trips.forEach((trip, index) => {
    const article = document.createElement("article");
    article.className = "trip";
    const stars = "★".repeat(trip.rating);
    article.innerHTML = tripDetails(trip) + `<div class="row">
      <b>${money(trip.total)}</b><span class="stars">${stars}</span>
      <button aria-label="${t("delete")} ${place(trip.from)} – ${place(trip.to)}"><i>${icon("delete")}</i></button>
    </div>`;
    article.querySelector("button").onclick = () => {
      trips.splice(index, 1);
      store("rahlati-trips", trips);
      renderTrips();
      (list.querySelectorAll("button")[Math.min(index, trips.length - 1)] || $("trips").querySelector(".close")).focus();
    };
    list.append(article);
  });
  $("sum").textContent = money(trips.reduce((sum, trip) => sum + trip.total, 0));
}
$("historyButton").onclick = () => {
  renderTrips();
  $("trips").showModal();
};
all(".close").forEach(button => button.onclick = () => button.closest("dialog").close());

function rate(value) {
  completed.rating = value;
  all("#stars label").forEach((label, i) => label.classList.toggle("lit", i < value));
  store("rahlati-trips", trips);
}
for (let i = 1; i <= 5; i++) {
  const label = document.createElement("label");
  label.innerHTML = `<input type="radio" name="rating" value="${i}" aria-label="${i} / 5">★`;
  label.onchange = () => rate(i);
  $("stars").append(label);
}
function arrive() {
  running = false;
  $("car").hidden = true;
  $("progress").hidden = true;
  $("start").hidden = false;
  $("options").inert = false;
  markers.forEach(marker => marker.disabled = false);
  $("language").disabled = false;
  $("historyButton").disabled = false;
  $("summary").innerHTML = `<div class="trip">${tripDetails(completed)}
    <div class="row"><b>${t("total")}</b><b>${money(completed.total)}</b></div></div>`;
  all("#stars input").forEach(input => input.checked = false);
  trips.unshift(completed);
  rate(0);
  $("arrival").showModal();
}
$("save").onclick = () => $("arrival").close();
$("arrival").onclose = () => {
  $("start").focus({ preventScroll: true });
};

function animateRide() {
  const car = $("car");
  const lengths = [0];
  for (let i = 1; i < route.length; i++) {
    const dx = route[i][0] - route[i - 1][0];
    const dy = route[i][1] - route[i - 1][1];
    lengths.push(lengths[i - 1] + Math.hypot(dx, dy));
  }
  let angle;
  const started = performance.now();
  function frame(now) {
    const progress = Math.min(1, Math.max(0, (now - started) / 6000));
    const at = progress * lengths.at(-1);
    const index = lengths.findIndex((length, i) => i > 0 && length >= at);
    const [x, y] = route[index - 1];
    const dx = route[index][0] - x, dy = route[index][1] - y;
    const segment = (at - lengths[index - 1]) / (lengths[index] - lengths[index - 1]);
    car.style.left = (x + segment * dx) / 10 + "%";
    car.style.top = (y + segment * dy) / 10 + "%";
    const heading = Math.atan2(dy * map.clientHeight, dx * map.clientWidth);
    const turn = heading - (angle ?? heading);
    angle = (angle ?? heading) + Math.atan2(Math.sin(turn), Math.cos(turn));
    car.style.rotate = angle + "rad";
    $("progress").querySelector("progress").value = progress;
    const remaining = t("remaining") + " " + durationText(Math.ceil((1 - progress) * completed.duration));
    if ($("remaining").textContent !== remaining) $("remaining").textContent = remaining;
    if (progress < 1) requestAnimationFrame(frame);
    else arrive();
  }
  requestAnimationFrame(frame);
}
$("start").onclick = () => {
  if (running || !$("time").value) return;
  completed = {
    from: from.selectedIndex, to: to.selectedIndex,
    vehicle: Number(document.querySelector("[name=vehicle]:checked").value),
    time: $("time").value, ...fare
  };
  running = true;
  pickingDestination = false;
  $("hint").textContent = "";
  $("options").inert = true;
  markers.forEach(marker => marker.disabled = true);
  $("language").disabled = true;
  $("historyButton").disabled = true;
  $("start").hidden = true;
  $("progress").hidden = false;
  $("remaining").textContent = t("remaining") + " " + durationText(completed.duration);
  $("progress").querySelector("progress").value = 0;
  $("car").hidden = false;
  changeZoom(1);
  if (window.innerWidth <= 800) {
    map.scrollIntoView({ behavior: "smooth" });
  }
  animateRide();
};
applyLanguage();
