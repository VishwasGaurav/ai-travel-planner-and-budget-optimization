import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Backpack, CalendarDays, Check,
  ChevronDown, Clock3, Compass, Download, Heart, MapPin, Menu, Minus,
  Plane, Plus, Sparkles, Wallet, X, Utensils, BedDouble, Bus, Landmark,
  Trees, ShoppingBag, Mountain, Sun, ShieldCheck, RefreshCw, Bookmark,
  CircleHelp, Users, SlidersHorizontal
} from "lucide-react";

const DESTINATIONS = [
  { name: "Jaipur", country: "Rajasthan, India", image: "photo-1599661046827-dacff0c0f09a", tag: "Royal heritage", budget: "₹12,000" },
  { name: "Goa", country: "West coast, India", image: "photo-1512343879784-a960bf40e7f2", tag: "Coastal escape", budget: "₹18,000" },
  { name: "Manali", country: "Himachal Pradesh, India", image: "photo-1626621341517-bbf3d9990a23", tag: "Mountain air", budget: "₹15,000" }
];
const INTERESTS = [
  { label: "Nature", icon: Trees }, { label: "History", icon: Landmark },
  { label: "Food", icon: Utensils }, { label: "Adventure", icon: Mountain },
  { label: "Culture", icon: Sun }, { label: "Shopping", icon: ShoppingBag }
];
const CATEGORY_META = {
  Heritage: { icon: Landmark, color: "terracotta" }, Culture: { icon: Compass, color: "terracotta" },
  Nature: { icon: Trees, color: "green" }, Food: { icon: Utensils, color: "yellow" },
  Adventure: { icon: Mountain, color: "blue" }, Shopping: { icon: ShoppingBag, color: "purple" }
};
const INR = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const today = new Date();
const toDateInput = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const plusDays = (date, days) => { const d = new Date(date); d.setDate(d.getDate() + days); return d; };
const getImage = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function Header({ onPlan, saved, onSaved }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header">
    <a className="brand" href="#home" aria-label="Wayfarer home"><span className="brand-mark"><Compass size={22}/></span><span>wayfarer<span className="brand-dot">.</span><small>TRAVEL, THOUGHTFULLY</small></span></a>
    <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
      <a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
      <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
      <a href="#budget" onClick={() => setMenuOpen(false)}>Smart budget</a>
    </nav>
    <div className="header-actions">
      <button className="saved-link" onClick={onSaved}><Heart size={17}/> Saved {saved ? <span className="saved-count">1</span> : ""}</button>
      <button className="button button-dark header-cta" onClick={onPlan}>Plan a trip <ArrowUpRight size={16}/></button>
    </div>
  </header>;
}

function Hero({ onPlan }) {
  return <section className="hero" id="home">
    <img className="hero-image" src={getImage("photo-1464822759023-fed622ff2c3b", 2200)} alt="Sunlit mountain landscape" />
    <div className="hero-overlay"/>
    <div className="hero-content">
      <div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> YOUR NEXT CHAPTER STARTS HERE</div>
      <h1>Go beyond<br/>the <em>ordinary.</em></h1>
      <p>Thoughtful trips, made just for you.<br className="desktop-break"/> Less planning. More living.</p>
      <button className="button button-cream hero-button" onClick={onPlan}>Design your journey <ArrowRight size={17}/></button>
      <div className="hero-proof"><span className="proof-avatars"><i>J</i><i>A</i><i>M</i></span><span>Made for curious travellers</span><span className="proof-star">✳</span></div>
    </div>
    <div className="hero-note"><span>01 / THE ART OF GETTING AWAY</span><span>Find your kind of somewhere <ArrowDown size={14}/></span></div>
    <div className="hero-stamp"><Compass size={25}/><span>TAKE THE<br/>SCENIC ROUTE</span></div>
  </section>;
}

function TripSearch({ onGenerate, loading, initialDestination = "" }) {
  const [destination, setDestination] = useState(initialDestination);
  const [startDate, setStartDate] = useState(toDateInput(plusDays(today, 14)));
  const [endDate, setEndDate] = useState(toDateInput(plusDays(today, 17)));
  const [budget, setBudget] = useState("25000");
  const [groupType, setGroupType] = useState("Friends");
  const [pace, setPace] = useState("Balanced");
  const [interests, setInterests] = useState(["Nature", "Food"]);
  const [error, setError] = useState("");
  useEffect(() => { if (initialDestination) setDestination(initialDestination); }, [initialDestination]);
  const days = useMemo(() => Math.max(1, Math.round((new Date(endDate) - new Date(startDate)) / 86400000) + 1), [startDate, endDate]);
  const toggleInterest = label => setInterests(prev => prev.includes(label) ? prev.filter(x => x !== label) : [...prev, label]);
  const submit = async e => {
    e.preventDefault();
    if (!destination.trim()) { setError("Choose a destination to start your journey."); return; }
    if (endDate < startDate) { setError("Your return date should be on or after your departure date."); return; }
    if (Number(budget) < 1000) { setError("Enter a budget of at least ₹1,000."); return; }
    setError("");
    await onGenerate({ destination: destination.trim(), startDate, endDate, budget: Number(budget), groupType, pace, interests });
  };
  return <form className="planner-form" onSubmit={submit}>
    <div className="form-topline"><div><span className="section-kicker">YOUR JOURNEY, YOUR RULES</span><h2>Let's make a plan.</h2><p>A few details. A world of possibilities.</p></div><span className="step-pill"><Sparkles size={14}/> AI-assisted</span></div>
    <div className="field"><label htmlFor="destination">Where to? <span>*</span></label><div className="input-with-icon"><MapPin size={18}/><input id="destination" value={destination} onChange={e => setDestination(e.target.value)} placeholder="Try Jaipur, Goa, Manali..." required maxLength={100}/></div></div>
    <div className="form-grid two">
      <div className="field"><label htmlFor="startDate">Departure</label><div className="input-with-icon"><CalendarDays size={17}/><input id="startDate" type="date" min={toDateInput(today)} value={startDate} onChange={e => {setStartDate(e.target.value); if (e.target.value > endDate) setEndDate(e.target.value);}} required/></div></div>
      <div className="field"><label htmlFor="endDate">Return</label><div className="input-with-icon"><CalendarDays size={17}/><input id="endDate" type="date" min={startDate} value={endDate} onChange={e => setEndDate(e.target.value)} required/></div></div>
    </div>
    <div className="field"><div className="label-row"><label htmlFor="budget">Your total budget</label><span className="field-hint">For the whole trip</span></div><div className="budget-input"><span>₹</span><input id="budget" type="number" min="1000" max="100000000" step="500" value={budget} onChange={e => setBudget(e.target.value)} required/><span className="budget-suffix">INR</span></div><input aria-label="Adjust budget" className="budget-slider" type="range" min="5000" max="150000" step="1000" value={Math.min(150000, Math.max(5000, Number(budget) || 5000))} onChange={e => setBudget(e.target.value)}/><div className="slider-labels"><span>₹5k</span><span>₹1.5L+</span></div></div>
    <div className="field"><label>Who's coming along?</label><div className="choice-row">{["Solo", "Couple", "Family", "Friends"].map(x => <button type="button" key={x} className={`choice-chip ${groupType === x ? "selected" : ""}`} onClick={() => setGroupType(x)}>{x}</button>)}</div></div>
    <div className="field"><label>What feels like you?</label><div className="interest-grid">{INTERESTS.map(({label, icon: Icon}) => <button type="button" key={label} className={`interest-chip ${interests.includes(label) ? "selected" : ""}`} onClick={() => toggleInterest(label)}><Icon size={16}/>{label}{interests.includes(label) && <Check className="interest-check" size={13}/>}</button>)}</div></div>
    <div className="field"><label>Travel rhythm</label><div className="pace-row">{["Relaxed", "Balanced", "Packed"].map(x => <button type="button" key={x} className={`pace-option ${pace === x ? "selected" : ""}`} onClick={() => setPace(x)}><span>{x}</span><small>{x === "Relaxed" ? "Room to breathe" : x === "Balanced" ? "A bit of everything" : "See it all"}</small></button>)}</div></div>
    <div className="form-summary"><div><CalendarDays size={16}/><span><strong>{days} {days === 1 ? "day" : "days"}</strong> planned</span></div><div><Wallet size={16}/><span><strong>{INR.format(Number(budget) || 0)}</strong> total</span></div></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-dark generate-button" type="submit" disabled={loading}>{loading ? <><span className="spinner"/> Crafting your trip...</> : <><Sparkles size={17}/> Generate my itinerary <ArrowRight size={17}/></>}</button>
    <p className="privacy-note"><ShieldCheck size={14}/> Demo mode · No account or paid API required</p>
  </form>;
}

function SectionHeading({ kicker, title, description, link }) {
  return <div className="section-heading"><div><span className="section-kicker">{kicker}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{link}</div>;
}

function Destinations({ onChoose }) {
  return <section className="destinations section-wrap" id="discover">
    <SectionHeading kicker="A LITTLE INSPIRATION" title={<>Somewhere you'll <em>love.</em></>} description="A few places to spark that feeling of getting away." link={<a className="text-link" href="#planner">Explore with your own ideas <ArrowUpRight size={16}/></a>}/>
    <div className="destination-grid">{DESTINATIONS.map((d, i) => <button className={`destination-card destination-${i + 1}`} key={d.name} onClick={() => onChoose(d.name)}>
      <img src={getImage(d.image, 900)} alt={`${d.name} travel destination`} loading="lazy"/>
      <span className="destination-number">0{i + 1}</span><span className="destination-arrow"><ArrowUpRight size={19}/></span>
      <span className="destination-info"><span className="destination-tag">{d.tag}</span><strong>{d.name}</strong><span className="destination-country"><MapPin size={13}/>{d.country}</span><span className="destination-budget">From <b>{d.budget}</b> <small>/ sample trip</small></span></span>
    </button>)}</div>
    <p className="micro-disclaimer">Budget labels are illustrative examples, not current quotes.</p>
  </section>;
}

function HowItWorks() {
  const steps = [
    { number: "01", icon: SlidersHorizontal, title: "Tell us your kind of trip", text: "Share where, when, your budget and the things you love doing." },
    { number: "02", icon: Sparkles, title: "Let the ideas flow", text: "Our demo planner matches your interests to a day-by-day outline." },
    { number: "03", icon: Wallet, title: "Make every rupee count", text: "See an estimated split for stays, transport, food and experiences." },
    { number: "04", icon: Compass, title: "Take it from here", text: "Save your plan, refine the details and verify live information before travel." }
  ];
  return <section className="how-section" id="how-it-works"><div className="section-wrap"><SectionHeading kicker="THE WAYFARER WAY" title={<>From daydream to <em>departure.</em></>} description="Less tab-hopping. A little more looking forward to it."/><div className="steps-grid">{steps.map(({number, icon: Icon, title, text}) => <article className="step-card" key={number}><div className="step-card-top"><span>{number}</span><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function BudgetSection() {
  const items = [
    { name: "Stay", pct: 32, icon: BedDouble, color: "budget-stay" },
    { name: "Transport", pct: 28, icon: Bus, color: "budget-transport" },
    { name: "Food", pct: 16, icon: Utensils, color: "budget-food" },
    { name: "Activities", pct: 14, icon: Compass, color: "budget-activities" },
    { name: "Buffer", pct: 10, icon: ShieldCheck, color: "budget-buffer" }
  ];
  return <section className="budget-section section-wrap" id="budget"><div className="budget-copy"><span className="section-kicker">A SMARTER WAY TO SPEND</span><h2>More memories.<br/><em>Less money stress.</em></h2><p>A good trip isn't about spending more. It's about making the most of what you have.</p><div className="budget-benefits"><div><span><Check size={16}/></span><p><b>Know where it goes</b><small>See a clear category-by-category split.</small></p></div><div><span><Check size={16}/></span><p><b>Keep a little aside</b><small>A contingency buffer for the unexpected.</small></p></div><div><span><Check size={16}/></span><p><b>Spot trade-offs early</b><small>Get prompts when the estimate looks tight.</small></p></div></div><a className="text-link" href="#planner">Build your budget <ArrowRight size={16}/></a></div>
    <div className="budget-visual"><div className="budget-card-head"><span>YOUR BUDGET, AT A GLANCE</span><span className="budget-head-icon"><Wallet size={17}/></span></div><div className="budget-total"><span>Example trip budget</span><strong>₹50,000</strong><small>Illustrative split from the project presentation</small></div><div className="budget-bar">{items.map(x => <span key={x.name} className={x.color} style={{width: `${x.pct}%`}} title={`${x.name} ${x.pct}%`}/>)}</div><div className="budget-legend">{items.map(({name,pct,icon: Icon,color}) => <div className="budget-legend-row" key={name}><span className={`legend-icon ${color}`}><Icon size={16}/></span><span>{name}<small>{pct}% of budget</small></span><b>₹{(50000*pct/100).toLocaleString("en-IN")}</b></div>)}</div><div className="budget-card-footer"><ShieldCheck size={16}/><span>10% set aside for life's little surprises</span></div></div>
  </section>;
}

function ItineraryResults({ plan, onClose, onSave, saved }) {
  const [activeDay, setActiveDay] = useState(0);
  const [showAll, setShowAll] = useState(false);
  if (!plan) return null;
  const categories = [
    ["stay", "Stay", BedDouble], ["transport", "Transport", Bus], ["food", "Food", Utensils],
    ["activities", "Activities", Compass], ["buffer", "Buffer", ShieldCheck]
  ];
  const currentDay = plan.itinerary[activeDay] || plan.itinerary[0];
  const downloadPlan = () => {
    const lines = [
      `WAYFARER — TRIP PLAN`,
      `Destination: ${plan.destination}`,
      `Dates: ${plan.dates.startDate} to ${plan.dates.endDate}`,
      `Budget: ${INR.format(plan.budget)}`,
      `Mode: Demo estimate — not live travel data`,
      "",
      ...plan.itinerary.flatMap(day => [`DAY ${day.day} — ${day.date}`, ...day.activities.map(a => `  ${a.time} · ${a.name} (${a.duration}) — ${INR.format(a.cost || 0)}\n  ${a.description}`), ""]),
      "BUDGET BREAKDOWN",
      ...categories.map(([key,label]) => `${label}: ${INR.format(plan.budgetBreakdown[key])}`),
      "",
      plan.disclaimer
    ];
    const blob = new Blob([lines.join("\n")], {type: "text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${plan.destination.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-trip-plan.txt`; a.click(); URL.revokeObjectURL(url);
  };
  return <section className="results-section" id="trip-results"><div className="results-header"><div><span className="section-kicker"><Sparkles size={13}/> YOUR PERSONAL TRIP OUTLINE</span><h2>Your {plan.destination} story <em>starts here.</em></h2><p>{plan.dates.dayCount} days · {plan.groupType} · {plan.pace} pace</p></div><button className="icon-button" onClick={onClose} aria-label="Close itinerary"><X size={20}/></button></div>
    <div className="results-toolbar"><div className="result-budget-pill"><Wallet size={17}/><span>Trip budget</span><strong>{INR.format(plan.budget)}</strong></div><div className="result-actions"><button className={`button button-outline ${saved ? "is-saved" : ""}`} onClick={onSave}><Bookmark size={16}/>{saved ? "Saved" : "Save plan"}</button><button className="button button-outline" onClick={downloadPlan}><Download size={16}/> Export .txt</button></div></div>
    <div className="results-grid"><div className="itinerary-panel"><div className="day-tabs">{plan.itinerary.map((day, i) => <button key={day.day} className={i === activeDay ? "day-tab active" : "day-tab"} onClick={() => setActiveDay(i)}><small>DAY {String(day.day).padStart(2,"0")}</small><strong>{day.date}</strong></button>)}</div><div className="day-content"><div className="day-title"><div><span className="section-kicker">DAY {String(currentDay.day).padStart(2,"0")} · {currentDay.date}</span><h3>{currentDay.title}</h3></div><span className="day-count">{currentDay.activities.length} stops</span></div><div className="activity-list">{currentDay.activities.map((activity, i) => {const meta = CATEGORY_META[activity.type] || CATEGORY_META.Culture; const Icon = meta.icon; return <article className="activity-item" key={activity.id}><div className="activity-timeline"><span className={`activity-icon ${meta.color}`}><Icon size={17}/></span>{i < currentDay.activities.length-1 && <span className="timeline-line"/>}</div><div className="activity-info"><div className="activity-time"><Clock3 size={13}/>{activity.time}<span>·</span>{activity.duration}</div><h4>{activity.name}</h4><p>{activity.description}</p><span className="activity-note">{activity.note}</span></div><strong className="activity-cost">{INR.format(activity.cost || 0)}</strong></article>})}</div><div className="day-navigation"><button className="text-link" disabled={activeDay===0} onClick={() => setActiveDay(x => x-1)}>← Previous day</button><button className="text-link" disabled={activeDay===plan.itinerary.length-1} onClick={() => setActiveDay(x => x+1)}>Next day →</button></div></div></div>
      <aside className="results-side"><div className="cost-card"><span className="section-kicker">SMART BUDGET SPLIT</span><h3>Every rupee, considered.</h3><p>Illustrative allocation based on your total budget.</p><div className="cost-total">{INR.format(plan.budget)}<small>total budget</small></div>{categories.map(([key,label,Icon]) => <div className="cost-row" key={key}><span><Icon size={15}/>{label}</span><b>{INR.format(plan.budgetBreakdown[key])}</b></div>)}<div className="cost-mini-bar">{categories.map(([key],i) => <span key={key} className={["budget-stay","budget-transport","budget-food","budget-activities","budget-buffer"][i]} style={{width:`${[32,28,16,14,10][i]}%`}}/>)}</div><div className="per-day"><span>Average budget / day</span><b>{INR.format(plan.perDayBudget)}</b></div></div>
      <div className="tips-card"><h3><Sparkles size={16}/> A few smart moves</h3>{plan.tips.map(t => <p key={t}><Check size={14}/>{t}</p>)}</div></aside></div>
    {plan.warnings?.length > 0 && <div className="warning-card"><CircleHelp size={18}/><div><strong>A quick heads-up</strong>{plan.warnings.map(w => <p key={w}>{w}</p>)}</div></div>}
    <p className="results-disclaimer"><ShieldCheck size={15}/>{plan.disclaimer}</p>
  </section>;
}

function Footer({ onPlan }) {
  return <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Compass size={22}/></span><span>wayfarer<span className="brand-dot">.</span><small>TRAVEL, THOUGHTFULLY</small></span></a><p>The world is wide.<br/>Your plans can be simple.</p><button className="button button-cream" onClick={onPlan}>Start dreaming <ArrowUpRight size={16}/></button></div><div className="footer-bottom"><span>© 2026 Wayfarer · Student project prototype</span><span>Thoughtful travel, one plan at a time <Compass size={13}/></span></div></footer>;
}

export default function App() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chosenDestination, setChosenDestination] = useState("");
  const [savedPlan, setSavedPlan] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wayfarer-saved-plan") || "null"); }
    catch { return null; }
  });
  const [showSaved, setShowSaved] = useState(false);
  const [apiStatus, setApiStatus] = useState("checking");

  useEffect(() => {
    fetch("https://ai-travel-planner-backend-wmkf.onrender.com/api/health")
      .then(response => {
        if (!response.ok) throw new Error("Backend health check failed");
        return response.json();
      })
      .then(() => setApiStatus("online"))
      .catch(() => setApiStatus("offline"));
  }, []);

  const scrollToPlanner = () => {
    document.getElementById("planner")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const generate = async form => {
    setLoading(true);
    setError("");
    setPlan(null);

    try {
      const response = await fetch("https://ai-travel-planner-backend-wmkf.onrender.com/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const text = await response.text();
console.log("API Response:", text);

let data;
try {
  data = JSON.parse(text);
} catch {
  throw new Error("Backend returned HTML instead of JSON: " + text.slice(0, 150));
}
      if (!response.ok) throw new Error(data.error || "Unable to generate itinerary.");

      setPlan(data);
      window.setTimeout(() => {
        document.getElementById("trip-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } catch (e) {
      setError(e.message || "The planner could not connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const savePlan = () => {
    if (!plan) return;
    setSavedPlan(plan);
    localStorage.setItem("wayfarer-saved-plan", JSON.stringify(plan));
  };

  const loadSaved = () => {
    if (savedPlan) {
      setPlan(savedPlan);
      setShowSaved(false);
      window.setTimeout(() => {
        document.getElementById("trip-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } else {
      setShowSaved(true);
    }
  };

  const chooseDestination = name => {
    setChosenDestination(name);
    scrollToPlanner();
    window.setTimeout(() => document.getElementById("destination")?.focus(), 400);
  };

  return <>
    <Header onPlan={scrollToPlanner} saved={Boolean(savedPlan)} onSaved={loadSaved} />
    <main>
      <Hero onPlan={scrollToPlanner} />
      <section className="planner-section section-wrap" id="planner">
        <div className="planner-intro">
          <span className="section-kicker">MADE FOR THE WAY YOU WANDER</span>
          <h2>Your trip should feel like <em>you.</em></h2>
          <p>No cookie-cutter packages. Just a starting point built around your budget, your pace and what makes you curious.</p>
          <div className="planner-trust">
            <span><Check size={15}/> Your interests</span>
            <span><Check size={15}/> Your budget</span>
            <span><Check size={15}/> Your pace</span>
          </div>
          <div className="planner-image-wrap">
            <img src={getImage("photo-1476514525535-07fb3b4ae5f1", 1100)} alt="A peaceful lake and mountains" loading="lazy" />
            <span className="image-caption"><Compass size={15}/> There's a whole world out there.</span>
          </div>
          <div className="planner-status">
            <span className={`status-dot ${apiStatus === "online" ? "online" : apiStatus === "offline" ? "offline" : ""}`} />
            <span>{apiStatus === "online" ? "Planner engine connected" : apiStatus === "offline" ? "Backend not connected" : "Connecting to planner engine..."}</span>
            <span className="demo-tag">DEMO MODE</span>
          </div>
        </div>
        <div className="planner-form-wrap">
          <TripSearch onGenerate={generate} loading={loading} initialDestination={chosenDestination} />
          {error && <div className="error-banner" role="alert"><CircleHelp size={18}/><span>{error}</span><button onClick={() => setError("")} aria-label="Dismiss error"><X size={16}/></button></div>}
        </div>
      </section>
      <ItineraryResults
        plan={plan}
        onClose={() => setPlan(null)}
        onSave={savePlan}
        saved={Boolean(savedPlan && plan && savedPlan.destination === plan.destination && savedPlan.dates?.startDate === plan.dates?.startDate)}
      />
      <Destinations onChoose={chooseDestination} />
      <HowItWorks />
      <BudgetSection />
      <section className="closing-cta">
        <img src={getImage("photo-1500530855697-b586d89ba3ee", 1800)} alt="Golden light across a scenic landscape" loading="lazy" />
        <div className="closing-overlay" />
        <div className="closing-content">
          <span className="eyebrow eyebrow-light">THE WORLD IS WAITING</span>
          <h2>Somewhere out there,<br/><em>it's already your time.</em></h2>
          <button className="button button-cream" onClick={scrollToPlanner}>Plan your escape <ArrowRight size={17}/></button>
        </div>
      </section>
    </main>
    <Footer onPlan={scrollToPlanner} />
    {showSaved && <div className="modal-backdrop" onClick={() => setShowSaved(false)}>
      <div className="saved-modal" onClick={e => e.stopPropagation()}>
        <button className="icon-button modal-close" onClick={() => setShowSaved(false)}><X size={18}/></button>
        <span className="modal-icon"><Bookmark size={22}/></span>
        <h3>No saved journeys yet</h3>
        <p>Generate a trip plan and tap “Save plan” to keep it in this browser.</p>
        <button className="button button-dark" onClick={() => { setShowSaved(false); scrollToPlanner(); }}>Plan a trip <ArrowRight size={16}/></button>
      </div>
    </div>}
  </>;
}