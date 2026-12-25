"use strict";

const NS = "http://www.w3.org/2000/svg";
const places = [
  { id: "airport", x: 2, y: 3, ar: "المطار", en: "Airport", label: "right-below" },
  { id: "station", x: 10, y: 5, ar: "محطة القطار", en: "Train station", label: "left-above" },
  { id: "market", x: 11, y: 6, ar: "السوق", en: "Market", label: "right-below" },
  { id: "mall", x: 17, y: 3, ar: "المول", en: "Mall", label: "left-below" },
  { id: "hospital", x: 5, y: 10, ar: "المستشفى", en: "Hospital", label: "right-below" },
  { id: "university", x: 14, y: 11, ar: "الجامعة", en: "University", label: "right-below" },
  { id: "stadium", x: 18, y: 16, ar: "الاستاد", en: "Stadium", label: "left-above" },
  { id: "beach", x: 7, y: 18, ar: "الشاطئ", en: "Beach", label: "right-above" }
];
const cars = { economy: 1, family: 1.35, luxury: 1.8 };
const dictionary = {
  ar: {
    brand: "رحلتي", eyebrow: "المدينة أقرب مما تظن", headline: "من هنا، <em>إلى حيث تريد.</em>", intro: "اختر وجهتك، شاهد طريقك وتكلفته، ودع الرحلة تبدأ.", explore: "استكشف المدينة", mapTitle: "خريطة رحلتك", mapScale: "٢٠ × ٢٠ كم", tapMap: "اضغط على مكان لتحديد", origin: "الانطلاق", destination: "الوصول", sea: "البحر", routeLegend: "مسار الرحلة", parkLegend: "حديقة", seaLegend: "البحر", bookKicker: "خطط رحلتك", bookTitle: "تفاصيل المشوار", carType: "نوع السيارة", economy: "اقتصادية", family: "عائلية", luxury: "فاخرة", tripTime: "وقت الرحلة", promoLabel: "كود الخصم <span class='optional'>(اختياري)</span>", fareEstimate: "تقدير التكلفة", currency: "ر.س", distance: "المسافة", km: "كم", duration: "المدة المتوقعة", min: "دقيقة", baseFare: "سعر الرحلة", discount: "الخصم", tax: "الضريبة (15%)", startTrip: "ابدأ الرحلة", onTheWay: "في الطريق إلى وجهتك", arrived: "وصلت بالسلامة!", rateTrip: "كيف كانت رحلتك؟", yourJourneys: "سجل المشاوير", myTrips: "رحلاتي", totalSpent: "مجموع المبالغ", footer: "رحلتي — المسافة تصبح حكاية.", themeDark: "الوضع الداكن", themeLight: "الوضع الفاتح", swap: "تبديل الانطلاق والوصول", samePlace: "اختر مكانين مختلفين للانطلاق والوصول.", empty: "لا توجد رحلات بعد. أول رحلة لك بانتظارك.", delete: "حذف الرحلة", rated: "نجوم", unrated: "دون تقييم", promoRah: "تم تطبيق خصم ١٠٪، بحد أقصى ١٥ ر.س.", promoWelcome: "تم تطبيق خصم الترحيب: ١٢ ر.س.", promoMinimum: "كود WELCOME يتطلب سعر رحلة لا يقل عن ٤٠ ر.س.", promoInvalid: "كود الخصم غير صحيح.", remaining: "دقيقة متبقية", arrivedSummary: "من {from} إلى {to} · {distance} كم · {total} ر.س", mapDescription: "خريطة تفاعلية بمقياس عشرين في عشرين كيلومترًا، تضم ثمانية أماكن وشوارع ومسار الرحلة.", rateLabel: "تقييم {n} من 5 نجوم", selectMap: "اختر {place} كنقطة {mode}", progressLabel: "تقدم الرحلة"
  },
  en: {
    brand: "Rahlati", eyebrow: "The city is closer than you think", headline: "From here, <em>to anywhere.</em>", intro: "Choose your destination, see your route and fare, and get moving.", explore: "EXPLORE THE CITY", mapTitle: "Your route map", mapScale: "20 × 20 km", tapMap: "Tap a place to set", origin: "Pickup", destination: "Drop-off", sea: "Sea", routeLegend: "Your route", parkLegend: "Park", seaLegend: "Sea", bookKicker: "PLAN YOUR RIDE", bookTitle: "Trip details", carType: "Car type", economy: "Economy", family: "Family", luxury: "Luxury", tripTime: "Trip time", promoLabel: "Promo code <span class='optional'>(optional)</span>", fareEstimate: "ESTIMATED TOTAL", currency: "SAR", distance: "Distance", km: "km", duration: "Estimated time", min: "min", baseFare: "Trip fare", discount: "Discount", tax: "Tax (15%)", startTrip: "Start trip", onTheWay: "On the way to your destination", arrived: "You've arrived!", rateTrip: "How was your trip?", yourJourneys: "YOUR JOURNEYS", myTrips: "My trips", totalSpent: "Total spent", footer: "Rahlati — every distance has a story.", themeDark: "Dark mode", themeLight: "Light mode", swap: "Swap pickup and drop-off", samePlace: "Choose two different places for pickup and drop-off.", empty: "No trips yet. Your first ride is waiting.", delete: "Delete trip", rated: "stars", unrated: "Not rated", promoRah: "10% discount applied, up to SAR 15.", promoWelcome: "Welcome discount applied: SAR 12.", promoMinimum: "WELCOME needs a trip fare of at least SAR 40.", promoInvalid: "Invalid promo code.", remaining: "min remaining", arrivedSummary: "{from} to {to} · {distance} km · {total} SAR", mapDescription: "Interactive 20 by 20 kilometer city map with eight places, streets, and the trip route.", rateLabel: "Rate {n} out of 5 stars", selectMap: "Set {place} as {mode}", progressLabel: "Trip progress"
  }
};

const $ = id => document.getElementById(id);
const readStored = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
const writeStored = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Page remains usable when storage is unavailable. */ } };
const safeHistory = () => { try { const data = JSON.parse(localStorage.getItem("rahlati-trips") || "[]"); return Array.isArray(data) ? data.filter(t => t && places.some(p => p.id === t.origin) && places.some(p => p.id === t.destination) && Number.isFinite(t.total) && Number.isFinite(t.distance) && !Number.isNaN(Date.parse(t.date))) : []; } catch { return []; } };
const state = {
  lang: readStored("rahlati-language", "ar") === "en" ? "en" : "ar",
  theme: readStored("rahlati-theme", "light") === "dark" ? "dark" : "light",
  origin: "airport", destination: "station", mapMode: "origin", running: false,
  trips: safeHistory(), latestTripId: null, fare: null, animationFrame: null
};
const place = id => places.find(p => p.id === id);
const name = id => place(id)?.[state.lang] || "";
const t = key => dictionary[state.lang][key];
const money = value => Number(value).toFixed(2);
const km = value => Number(value).toFixed(1);

function translate() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = state.theme;
  document.title = state.lang === "ar" ? "رحلتي | حجز رحلة داخل المدينة" : "Rahlati | Book a city ride";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $("svgDesc").textContent = t("mapDescription");
  $("svgTitle").textContent = state.lang === "ar" ? "خريطة المدينة" : "City map";
  $("themeText").textContent = t(state.theme === "dark" ? "themeLight" : "themeDark");
  $("themeToggle").setAttribute("aria-label", $("themeText").textContent);
  $("themeToggle").title = $("themeText").textContent;
  $("themeIcon").textContent = state.theme === "dark" ? "☀" : "◐";
  $("languageToggle").textContent = state.lang === "ar" ? "EN" : "عربي";
  $("languageToggle").setAttribute("aria-label", state.lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  $("swapButton").setAttribute("aria-label", t("swap"));
  $("swapButton").title = t("swap");
  $("mapTools").setAttribute("aria-label", state.lang === "ar" ? "اختيار نقطة على الخريطة" : "Choose a map point");
  $("progressTrack").setAttribute("aria-label", t("progressLabel"));
  $("ratingStars").setAttribute("aria-label", state.lang === "ar" ? "تقييم الرحلة من خمس نجوم" : "Rate the trip out of five stars");
  renderSelects(); renderMarkers(); updateFare(); renderHistory(); renderArrival();
}

function renderSelects() {
  for (const [id, selected] of [["originSelect", state.origin], ["destinationSelect", state.destination]]) {
    const select = $(id); select.replaceChildren();
    places.forEach(p => { const option = document.createElement("option"); option.value = p.id; option.textContent = p[state.lang]; select.append(option); });
    select.value = selected;
  }
}

function svgEl(tag, attributes = {}) {
  const el = document.createElementNS(NS, tag);
  Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function renderMarkers() {
  const root = $("mapMarkers"); root.replaceChildren();
  places.forEach(p => {
    const x = p.x * 30, y = p.y * 30;
    const group = svgEl("g", { class: "place-marker", tabindex: "0", role: "button", "data-id": p.id, "data-state": p.id === state.origin ? "origin" : p.id === state.destination ? "destination" : "none" });
    group.setAttribute("aria-label", t("selectMap").replace("{place}", p[state.lang]).replace("{mode}", t(state.mapMode)));
    group.append(svgEl("circle", { class: "pin-outer", cx: x, cy: y, r: "9" }), svgEl("circle", { class: "pin-core", cx: x, cy: y, r: "3.4" }));
    const text = svgEl("text", { class: "place-label", x: "0", y: "0" }); text.textContent = p[state.lang];
    group.append(text); root.append(group);
    const width = Math.ceil(text.getComputedTextLength()) + 18;
    const above = p.label.endsWith("above"); const left = p.label.startsWith("left");
    const bx = Math.max(4, Math.min(596 - width, left ? x - width - 13 : x + 13));
    const by = Math.max(4, Math.min(570, above ? y - 31 : y + 13));
    const bg = svgEl("rect", { class: "place-label-bg", x: bx, y: by, width, height: "22", rx: "8" });
    group.insertBefore(bg, text);
    text.setAttribute("x", bx + 9); text.setAttribute("y", by + 15);
    group.addEventListener("click", () => choosePlace(p.id, true));
    group.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); choosePlace(p.id, true); } });
  });
}

function setMapMode(mode) {
  state.mapMode = mode;
  for (const [id, value] of [["modeOrigin", "origin"], ["modeDestination", "destination"]]) {
    const active = value === mode; $(id).classList.toggle("active", active); $(id).setAttribute("aria-pressed", String(active));
  }
  document.querySelectorAll(".place-marker").forEach(el => el.setAttribute("aria-label", t("selectMap").replace("{place}", name(el.dataset.id)).replace("{mode}", t(mode))));
}

function setSelectionMessage(message = "", error = false) {
  $("selectionMessage").textContent = message;
  $("selectionMessage").classList.toggle("error", error);
}

function choosePlace(id, fromMap = false) {
  if (state.running) return;
  const other = state.mapMode === "origin" ? state.destination : state.origin;
  if (id === other) {
    setSelectionMessage(t("samePlace"), true);
    renderSelects();
    return;
  }
  state[state.mapMode] = id;
  setSelectionMessage();
  $("carMarker").setAttribute("visibility", "hidden");
  renderSelects(); renderMarkers(); updateFare();
  if (fromMap) rootFocus(id);
}

function rootFocus(id) { document.querySelector(`.place-marker[data-id="${id}"]`)?.focus({ preventScroll: true }); }

function routeData() {
  const a = place(state.origin), b = place(state.destination);
  if (!a || !b || a.id === b.id) return null;
  const x1 = a.x * 30, y1 = a.y * 30, x2 = b.x * 30, y2 = b.y * 30;
  return { a, b, path: `M ${x1} ${y1} H ${x2} V ${y2}` };
}

function calculate() {
  const route = routeData(); if (!route) return null;
  const distance = Math.round(Math.hypot(route.a.x - route.b.x, route.a.y - route.b.y) * 1.3 * 10) / 10;
  const duration = Math.ceil(distance * 2.4);
  const time = $("tripTime").value;
  const peak = time >= "07:00" && time < "09:00" || time >= "16:00" && time < "19:00" ? 1.25 : 1;
  const fare = Math.max(20, (8 + 2.5 * distance + 0.4 * duration) * cars[$("carSelect").value] * peak);
  const code = $("promoInput").value.trim().toUpperCase();
  let discount = 0, promoMessage = "", promoType = "";
  if (code === "RAHLA10") { discount = Math.min(fare * 0.1, 15); promoMessage = t("promoRah"); promoType = "success"; }
  else if (code === "WELCOME") { if (fare >= 40) { discount = 12; promoMessage = t("promoWelcome"); promoType = "success"; } else { promoMessage = t("promoMinimum"); promoType = "error"; } }
  else if (code) { promoMessage = t("promoInvalid"); promoType = "error"; }
  const tax = (fare - discount) * 0.15;
  const total = fare - discount + tax;
  return { distance, duration, fare, discount, tax, total, promoMessage, promoType, route };
}

function updateFare() {
  const fare = calculate(); state.fare = fare;
  $("routePath").setAttribute("d", fare?.route.path || "");
  $("routeHalo").setAttribute("d", fare?.route.path || "");
  $("distanceValue").textContent = fare ? km(fare.distance) : "0.0";
  $("durationValue").textContent = fare ? String(fare.duration) : "0";
  $("fareValue").textContent = money(fare?.fare || 0);
  $("discountValue").textContent = money(fare?.discount || 0);
  $("taxValue").textContent = money(fare?.tax || 0);
  $("totalValue").textContent = money(fare?.total || 0);
  $("startButton").disabled = !fare || state.running;
  $("promoMessage").textContent = fare?.promoMessage || "";
  $("promoMessage").className = `field-message ${fare?.promoType || ""}`;
}

function setControlsDisabled(disabled) {
  ["originSelect", "destinationSelect", "swapButton", "carSelect", "tripTime", "promoInput", "modeOrigin", "modeDestination"].forEach(id => $(id).disabled = disabled);
  document.querySelectorAll(".place-marker").forEach(el => { el.setAttribute("aria-disabled", String(disabled)); el.setAttribute("tabindex", disabled ? "-1" : "0"); });
  $("startButton").disabled = disabled;
}

function startTrip() {
  if (state.running || !state.fare) return;
  $("arrivalCard").hidden = true;
  const snapshot = { ...state.fare, origin: state.origin, destination: state.destination, car: $("carSelect").value, time: $("tripTime").value };
  state.running = true; setControlsDisabled(true);
  const path = $("routePath"), length = path.getTotalLength(), car = $("carMarker");
  const track = $("progressTrack"), fill = $("progressFill");
  $("tripProgress").hidden = false; car.setAttribute("visibility", "visible");
  let started = null;
  function tick(timestamp) {
    if (started === null) started = timestamp;
    const fraction = Math.min(1, (timestamp - started) / 6000);
    const eased = fraction * fraction * (3 - 2 * fraction);
    const pos = path.getPointAtLength(length * eased);
    const ahead = path.getPointAtLength(Math.min(length, length * eased + 1));
    const behind = path.getPointAtLength(Math.max(0, length * eased - 1));
    const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
    car.setAttribute("transform", `translate(${pos.x} ${pos.y}) rotate(${angle})`);
    fill.style.width = `${fraction * 100}%`;
    track.setAttribute("aria-valuenow", String(Math.round(fraction * 100)));
    $("remainingTime").textContent = `${Math.ceil(snapshot.duration * (1 - fraction))} ${t("remaining")}`;
    if (fraction < 1) state.animationFrame = requestAnimationFrame(tick);
    else finishTrip(snapshot);
  }
  state.animationFrame = requestAnimationFrame(tick);
}

function finishTrip(snapshot) {
  state.running = false; state.animationFrame = null; setControlsDisabled(false);
  $("tripProgress").hidden = true;
  const trip = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    origin: snapshot.origin, destination: snapshot.destination, car: snapshot.car, time: snapshot.time,
    distance: snapshot.distance, duration: snapshot.duration, fare: snapshot.fare,
    discount: snapshot.discount, tax: snapshot.tax, total: snapshot.total,
    rating: null, date: new Date().toISOString()
  };
  state.latestTripId = trip.id;
  state.trips.unshift(trip); saveHistory(); renderHistory(); renderArrival(); updateFare();
}

function saveHistory() { writeStored("rahlati-trips", JSON.stringify(state.trips)); }

function renderArrival() {
  const card = $("arrivalCard");
  if (state.running) { card.hidden = true; return; }
  const trip = state.trips.find(item => item.id === state.latestTripId);
  if (!trip) { card.hidden = true; return; }
  card.hidden = false;
  $("arrivalSummary").textContent = t("arrivedSummary").replace("{from}", name(trip.origin)).replace("{to}", name(trip.destination)).replace("{distance}", km(trip.distance)).replace("{total}", money(trip.total));
  const stars = $("ratingStars"); stars.replaceChildren();
  for (let n = 1; n <= 5; n++) {
    const button = document.createElement("button"); button.type = "button"; button.className = `star-button${n <= trip.rating ? " selected" : ""}`;
    button.textContent = "★"; button.setAttribute("aria-label", t("rateLabel").replace("{n}", String(n)));
    button.setAttribute("aria-pressed", String(n === trip.rating));
    button.addEventListener("click", () => { trip.rating = n; saveHistory(); renderArrival(); renderHistory(); stars.querySelectorAll("button")[n - 1]?.focus(); });
    stars.append(button);
  }
}

function renderHistory() {
  const list = $("historyList"); list.replaceChildren();
  const total = state.trips.reduce((sum, trip) => sum + trip.total, 0);
  $("historyTotal").textContent = money(total);
  if (!state.trips.length) { const empty = document.createElement("div"); empty.className = "empty-history"; empty.textContent = t("empty"); list.append(empty); return; }
  state.trips.forEach(trip => {
    const item = document.createElement("article"); item.className = "history-item";
    const icon = document.createElement("span"); icon.className = "history-icon"; icon.setAttribute("aria-hidden", "true"); icon.textContent = "↗";
    const route = document.createElement("div"); route.className = "history-route";
    const title = document.createElement("strong"); title.textContent = `${name(trip.origin)} ← ${name(trip.destination)}`;
    if (state.lang === "en") title.textContent = `${name(trip.origin)} → ${name(trip.destination)}`;
    const date = document.createElement("small");
    const formatted = new Intl.DateTimeFormat(state.lang === "ar" ? "ar-SA" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(trip.date));
    date.textContent = `${formatted} · ${km(trip.distance)} ${t("km")}`; route.append(title, date);
    const amount = document.createElement("div"); amount.className = "history-amount"; amount.textContent = `${money(trip.total)} ${t("currency")}`;
    const rating = document.createElement("small"); rating.textContent = trip.rating ? `${"★".repeat(trip.rating)} ${trip.rating}/5` : t("unrated"); amount.append(rating);
    const del = document.createElement("button"); del.type = "button"; del.className = "delete-button"; del.textContent = "×"; del.setAttribute("aria-label", `${t("delete")}: ${name(trip.origin)} ${name(trip.destination)}`);
    del.addEventListener("click", () => { state.trips = state.trips.filter(item => item.id !== trip.id); if (state.latestTripId === trip.id) state.latestTripId = null; saveHistory(); renderHistory(); renderArrival(); });
    item.append(icon, route, amount, del); list.append(item);
  });
}

$("originSelect").addEventListener("change", event => { setMapMode("origin"); choosePlace(event.target.value); });
$("destinationSelect").addEventListener("change", event => { setMapMode("destination"); choosePlace(event.target.value); });
$("modeOrigin").addEventListener("click", () => setMapMode("origin"));
$("modeDestination").addEventListener("click", () => setMapMode("destination"));
$("swapButton").addEventListener("click", () => { [state.origin, state.destination] = [state.destination, state.origin]; setSelectionMessage(); $("carMarker").setAttribute("visibility", "hidden"); renderSelects(); renderMarkers(); updateFare(); });
for (const id of ["carSelect", "tripTime", "promoInput"]) $(id).addEventListener(id === "promoInput" ? "input" : "change", updateFare);
$("startButton").addEventListener("click", startTrip);
$("themeToggle").addEventListener("click", () => { state.theme = state.theme === "light" ? "dark" : "light"; writeStored("rahlati-theme", state.theme); translate(); });
$("languageToggle").addEventListener("click", () => { state.lang = state.lang === "ar" ? "en" : "ar"; writeStored("rahlati-language", state.lang); translate(); });

translate();
