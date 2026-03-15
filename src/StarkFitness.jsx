/* eslint-disable */
import { useState, useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaGoogle, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const GOLD = "#F5C518";

const SERVICES = [
  { title: "Life Style Fitness", tag: "LIFESTYLE", img: "/gymimages/SaveClip.App_494106624_17914014126097257_4243320586724315344_n.jpg" },
  { title: "50 Days Fat Loss Program", tag: "FAT BURN", img: "/gymimages/SaveClip.App_621132504_17987246120929537_7446724576725324066_n.jpg" },
  { title: "Weight Loss / Weight Gain", tag: "TRANSFORM", img: "/gymimages/SaveClip.App_622549409_18082161266241831_5139225710864317659_n.jpg" },
  { title: "Agility / Mobility", tag: "FLEXIBLE", img: "/gymimages/SaveClip.App_623151237_18067065992234508_3400764084948244112_n.jpg" },
  { title: "Crossfit", tag: "CROSSFIT", img: "/gymimages/SaveClip.App_624941484_18141520105475824_4606249629615869957_n.jpg" },
  { title: "Functional Training", tag: "FUNCTION", img: "/gymimages/SaveClip.App_625458300_18074721929523388_7079755728517590749_n.jpg" },
  { title: "Nutritional Consulting", tag: "NUTRITION", img: "/gymimages/SaveClip.App_625643384_18116651284611251_5776119944700010179_n.jpg" },
  { title: "Resistance Training", tag: "RESISTANCE", img: "/gymimages/SaveClip.App_632800036_18389954881195067_2892063644963731551_n.jpg" },
  { title: "Strength & Conditioning", tag: "STRENGTH", img: "/gymimages/gymlogo.jpg" },
  { title: "12 Week Body Transformation Challenge", tag: "CHALLENGE", img: "/gymimages/SaveClip.App_619901459_18007198115832645_179932287741954376_n.jpg" },
  { title: "Personal Training", tag: "1-ON-1", img: "/gymimages/SaveClip.App_621793559_17916775053256363_1756176958063908638_n.jpg" },
  { title: "High Altitude Training For Mountain Treks", tag: "ALTITUDE", img: "/gymimages/SaveClip.App_621898537_18028903379789046_6634177723671901136_n.jpg" },
  { title: "Yoga Support", tag: "YOGA", img: "/gymimages/SaveClip.App_493786895_17914123269097257_1836963860448723762_n.jpg" },
];

const FACILITY_RULES = [
  "Please wear proper workout attire",
  "No outdoor shoes allowed in workout area",
  "Bring your own water bottle and towel",
  "Clean equipment after use",
  "No phone calls during workout sessions",
  "Respect time limits on equipment during peak hours",
  "Follow trainer instructions at all times",
  "No food or drinks (except water) in workout area",
  "Report any equipment issues immediately",
  "Maintain proper gym etiquette and hygiene",
];

const STATS = [
  { display: 10, suffix: "K+", label: "TRAINEES", decimal: false },
  { display: 15, suffix: "K+", label: "WEIGHT LOSS", decimal: false },
  { display: 8, suffix: "+", label: "YEARS EXP", decimal: false },
  { display: 4.8, suffix: "★", label: "RATING", decimal: true },
];

const EVENTS = [
  { num: "01", title: "FITNESS CHALLENGE" },
  { num: "02", title: "CARDIO ENDURANCE CHALLENGE" },
  { num: "03", title: "DEAD LIFTING PRO STATE LEAGUE" },
  { num: "04", title: "WEIGHTLIFTING COMPETITION" },
];

const REVIEWS = [
  {
    name: "Revanth Menon",
    text: "I lost 10 kgs in 5 months! The transformation wouldn't have been possible without the amazing environment and support provided here by management and staff.",
    stars: 5,
    tag: "Local Guide"
  },
  {
    name: "Akshay Sharma",
    text: "New to the city and Stark Fitness was a relief. Great equipment, clean setup, and very supportive trainers. Motivating vibes, highly recommended! 💪",
    stars: 5,
    tag: "Member"
  },
  {
    name: "Deebika Deepi",
    text: "Lost 15kg postpartum weight with Trainer Kalyan's exceptional training. He's so motivating, talented and patient. Neatly maintained gym for best results.",
    stars: 5,
    tag: "Local Guide"
  },
  {
    name: "Kishore Kumar",
    text: "Amazing facility with top-notch equipment and environment. Definitely one of the best gyms in BTM Bangalore. Special thanks to trainer Ranjith!",
    stars: 5,
    tag: "Member"
  },
  {
    name: "Sohail Hamza",
    text: "The best gym in BTM. Trainers Kalyan and Ranjith are very friendly and there's no pressure for personal training. Perfect place for beginners.",
    stars: 5,
    tag: "Local Guide"
  }
];

const REEL_REVIEWS = [
  { reelId: "DBdqP9nyKIU", local: "/videos/Chasing gains and breaking chains 🏋️_♀️#gym #fitness #deadlift #strengthtraining #fitnessmotiva.mp4" },
  { reelId: "DAvtv2Hy9Wr", local: "/videos/Fitness is not a destination, it’s a way of life🖤.mp4" },
  { reelId: "C9rJKbIt7ic", local: "/videos/Lifting heavy and leveling up💪🏻#gymmotivation #deadlift #deadliftday #strengthtraining #lifthe.mp4" },
  { reelId: "C5PqO3aPIrv", local: "/videos/Notice compound interest 😅😂...“Welcome to stark fitness gym– the ultimate place where fitness .mp4" },
  { reelId: "C8u4qihBH6N", local: "/videos/भरम है ।.mp4" },
  { reelId: "C9bn2-vtZxD", local: "/videos/Chasing gains and breaking chains 🏋️_♀️#gym #fitness #deadlift #strengthtraining #fitnessmotiva.mp4" },
  { reelId: "DAk67MrSUWg", local: "/videos/Fitness is not a destination, it’s a way of life🖤.mp4" },
];

const MARQUEE = ["CROSSFIT", "WEIGHT TRAINING", "DIET PLAN", "STRETCHING", "CARDIO", "YOGA", "STRENGTH", "ENDURANCE"];

const NEW_MARQUEE = ["STRENGTH", "POWER", "SPEED", "AGILITY", "ENDURANCE", "PERFORMANCE", "BALANCE", "MOBILITY", "FLEXIBILITY", "STAMINA", "RECOVERY"];

const HOURS = [
  ["Monday", "6am – 10pm"], ["Tuesday", "6am – 10pm"], ["Wednesday", "6am – 10pm"],
  ["Thursday", "6am – 10pm"], ["Friday", "6am – 10pm"], ["Saturday", "6am – 10pm"], ["Sunday", "6am – 10pm"],
];

const WHY = [
  { icon: "⚡", title: "2500 SQ.FT GYM", desc: "Bursting with contemporary equipment and an inspiring atmosphere in our massive, purpose-built facility.", from: "left", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80" },
  { icon: "🔧", title: "CUTTING-EDGE EQUIPMENT", desc: "Up-to-date, high-performing equipment that is safe, effective, and results-driven.", from: "right", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80" },
  { icon: "🎯", title: "WEIGHT LOSS PROGRAMS", desc: "Fully customized programs based on your lifestyle and body type — with expert diet advice at every step.", from: "left", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80" },
  { icon: "🏅", title: "CERTIFIED INSTRUCTORS", desc: "Licensed experts with years of practical expertise in both group fitness and personal training.", from: "right", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80" },
];

const GALLERY = [
  { img: "/starkfitness/unnamed.webp", from: "left" },
  { img: "/starkfitness/unnamed (1).webp", from: "bottom" },
  { img: "/starkfitness/unnamed (2).webp", from: "bottom" },
  { img: "/starkfitness/unnamed (3).webp", from: "right" },
  { img: "/starkfitness/unnamed (4).webp", from: "left" },
  { img: "/starkfitness/unnamed (5).webp", from: "bottom" },
  { img: "/starkfitness/unnamed (6).webp", from: "right" },
  { img: "/starkfitness/unnamed (7).webp", from: "left" },
  { img: "/starkfitness/unnamed (8).webp", from: "bottom" },
  { img: "/starkfitness/unnamed (9).webp", from: "bottom" },
  { img: "/starkfitness/unnamed (10).webp", from: "right" },
  { img: "/starkfitness/unnamed (11).webp", from: "left" },
];

/* ── HOOKS ─────────────────────────────────────────────── */
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── ANIMATED COUNTER ──────────────────────────────────── */
function Counter({ end, suffix, decimal, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useInView(0.3);
  const started = useRef(false);

  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setCount(decimal ? (end * e).toFixed(1) : Math.floor(end * e));
      if (p < 1) requestAnimationFrame(tick);
      else setCount(decimal ? end.toFixed(1) : end);
    };
    requestAnimationFrame(tick);
  }, [visible, end, duration, decimal]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── SLIDE-IN REVEAL ───────────────────────────────────── */
function SlideIn({ children, from = "bottom", delay = 0, className = "" }) {
  const [ref, visible] = useInView(0.12);
  const map = {
    bottom: "translateY(60px)", top: "translateY(-60px)",
    left: "translateX(-70px)", right: "translateX(70px)",
  };
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0,0)" : map[from],
      transition: `opacity 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}s,
                   transform 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
    }}>
      {children}
    </div>
  );
}

/* ── BADGE ─────────────────────────────────────────────── */
function Badge({ children }) {
  return (
    <span style={{
      display: "inline-block", background: GOLD, color: "#000",
      fontWeight: 900, fontSize: "0.65rem", padding: "3px 12px",
      letterSpacing: "0.25em", textTransform: "uppercase",
      clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
    }}>{children}</span>
  );
}

/* ── MARQUEE BAR ───────────────────────────────────────── */
function MarqueeBar({ reverse = false, items = MARQUEE }) {
  return (
    <div style={{ overflow: "hidden", borderTop: `1px solid ${GOLD}22`, borderBottom: `1px solid ${GOLD}22`, background: "#0d0d0d", padding: "12px 0" }}>
      <div style={{ display: "inline-flex", whiteSpace: "nowrap", animation: `${reverse ? "marqueeR" : "marquee"} 22s linear infinite` }}>
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} style={{
            margin: "0 2rem", fontFamily: "'Bebas Neue',sans-serif",
            color: i % 2 === 0 ? GOLD : "#2a2a2a",
            letterSpacing: "0.25em", fontSize: "clamp(0.75rem,2vw,1rem)",
            display: "flex", alignItems: "center", gap: "1.25rem",
          }}>
            {item}
            <span style={{ color: GOLD, fontSize: "0.4rem", opacity: 0.5 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── SERVICE CARD ──────────────────────────────────────── */
function ServiceCard({ s }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={`https://wa.me/919916599850?text=Hi! I'm interested in ${encodeURIComponent(s.title)}`} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{
          position: "relative", overflow: "hidden", cursor: "pointer",
          height: "clamp(220px,30vw,400px)",
          transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1)",
          transform: hov ? "scale(1.03)" : "scale(1)",
        }}>
        <img src={s.img} alt={s.title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.8s ease",
          transform: hov ? "scale(1.1)" : "scale(1)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: hov
            ? `linear-gradient(160deg,${GOLD}BB 0%,#000000CC 55%)`
            : "linear-gradient(to top,#000000F0 35%,transparent 100%)",
          transition: "background 0.5s",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: GOLD,
          transform: hov ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left", transition: "transform 0.4s ease",
        }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, padding: "clamp(12px,2vw,20px)" }}>
          <Badge>{s.tag}</Badge>
          <div style={{
            color: "white", fontFamily: "'Bebas Neue',sans-serif",
            fontSize: "clamp(1rem,2.5vw,1.6rem)", letterSpacing: "0.05em",
            marginTop: 8, lineHeight: 1.1,
          }}>{s.title}</div>
        </div>
        <div style={{
          position: "absolute", top: 12, right: 12,
          width: 36, height: 36, border: `2px solid ${GOLD}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: GOLD, fontWeight: 900, fontSize: "0.9rem",
          opacity: hov ? 1 : 0, transition: "opacity 0.3s",
        }}>→</div>
      </div>
    </a>
  );
}

/* ── BMI CALCULATOR ────────────────────────────────────── */
function BMISection() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [activity, setActivity] = useState("");
  const [goal, setGoal] = useState("");
  const [res, setRes] = useState(null);

  const calc = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    const a = parseInt(age);
    if (!h || !w || !a || !gender || !activity || !goal) { alert("Please fill all fields!"); return; }
    const bmi = (w / (h * h)).toFixed(1);
    const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal Weight" : bmi < 30 ? "Overweight" : "Obese";
    const bmr = gender === "male"
      ? 10 * w + 6.25 * (h * 100) - 5 * a + 5
      : 10 * w + 6.25 * (h * 100) - 5 * a - 161;

    const actFactor = { "sedentary": 1.2, "light": 1.375, "moderate": 1.55, "active": 1.725, "very": 1.9 }[activity] || 1.2;
    let tdee = bmr * actFactor;

    if (goal === "lose") tdee -= 500;
    if (goal === "gain") tdee += 500;

    const ideal = gender === "male"
      ? (50 + 2.3 * (h * 100 / 2.54 - 60)).toFixed(1)
      : (45.5 + 2.3 * (h * 100 / 2.54 - 60)).toFixed(1);

    setRes({ bmi, cat, tdee: Math.round(tdee), ideal });
  };

  const inputStyle = {
    width: "100%", background: "#0a0a0a", border: `1px solid ${GOLD}33`,
    color: "white", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600,
    fontSize: "clamp(0.9rem,2vw,1.1rem)", padding: "12px 16px", outline: "none",
    transition: "border-color 0.3s",
  };

  return (
    <section style={{ background: "#050505", padding: "clamp(3rem,8vw,6rem) clamp(1rem,5vw,3rem)", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(2rem,5vw,4rem)", alignItems: "center" }}>
          <div style={{ flex: "1 1 min(100%, 500px)" }}>
            <SlideIn from="left">
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(2.5rem,6vw,4.5rem)", lineHeight: 1, marginBottom: "1rem", textTransform: "uppercase" }}>
                CALCULATE YOUR <span style={{ color: GOLD }}>BMI NOW!!</span>
              </h2>
              <h3 style={{ color: "white", fontSize: "clamp(1.1rem,2vw,1.4rem)", fontWeight: 700, marginBottom: "0.5rem" }}>
                Welcome to Stark Fitness! We believe that
              </h3>
              <p style={{ color: "#888", fontSize: "clamp(0.9rem,1.5vw,1rem)", lineHeight: 1.6, marginBottom: "2rem" }}>
                Your health is the main asset of your life. It encompasses our mind, body & soul.
              </p>
            </SlideIn>

            <SlideIn from="bottom" delay={0.1}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.15em", marginBottom: 6 }}>Height / cm</label>
                  <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="Height / cm" style={inputStyle} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = GOLD + "33"} />
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.15em", marginBottom: 6 }}>Weight / kg</label>
                  <input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="Weight / kg" style={inputStyle} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = GOLD + "33"} />
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.15em", marginBottom: 6 }}>Age of you</label>
                  <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="Age of you" style={inputStyle} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = GOLD + "33"} />
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.15em", marginBottom: 6 }}>Gender</label>
                  <select value={gender} onChange={e => setGender(e.target.value)} style={{ ...inputStyle, appearance: "none" }} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = GOLD + "33"}>
                    <option value="" disabled>Select a gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.15em", marginBottom: 6 }}>Activity Factor</label>
                  <select value={activity} onChange={e => setActivity(e.target.value)} style={{ ...inputStyle, appearance: "none" }} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = GOLD + "33"}>
                    <option value="" disabled>Select an activity factor</option>
                    <option value="sedentary">Sedentary (little/no exercise)</option>
                    <option value="light">Light (exercise 1-3 times/week)</option>
                    <option value="moderate">Moderate (exercise 3-5 times/week)</option>
                    <option value="active">Active (exercise 6-7 times/week)</option>
                    <option value="very">Very Active (hard exercise daily)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.15em", marginBottom: 6 }}>I want...</label>
                  <select value={goal} onChange={e => setGoal(e.target.value)} style={{ ...inputStyle, appearance: "none" }} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = GOLD + "33"}>
                    <option value="" disabled>I want (choose an option)</option>
                    <option value="lose">Lose Weight</option>
                    <option value="maintain">Maintain Weight</option>
                    <option value="gain">Gain Muscle</option>
                  </select>
                </div>
              </div>
            </SlideIn>
          </div>

          <SlideIn from="right" delay={0.2} className="bmi-btn-container">
            <button onClick={calc} style={{
              background: GOLD, border: "none", color: "#000", fontFamily: "'Bebas Neue',sans-serif",
              fontSize: "clamp(1.5rem,3vw,2rem)", padding: "20px 10px", lineHeight: 1.2,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              cursor: "pointer", clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
              transition: "transform 0.2s, filter 0.2s", height: "100%", minHeight: "300px"
            }}
              onMouseEnter={e => { e.currentTarget.style.filter = "brightness(1.1)"; e.currentTarget.style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { e.currentTarget.style.filter = "brightness(1)"; e.currentTarget.style.transform = "scale(1)"; }}>
              {"CALCULATE".split("").map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>)}
              <div style={{ height: "20px" }}></div>
              {"BMI".split("").map((l, i) => <span key={i} style={{ display: "block", color: "#fff", textShadow: "1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000" }}>{l}</span>)}
            </button>
          </SlideIn>
        </div>

        {res && (
          <SlideIn from="bottom">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1rem", marginTop: "2rem", borderTop: `1px solid ${GOLD}33`, paddingTop: "2rem" }}>
              {[
                { label: "BMI SCORE", val: res.bmi, gold: true },
                { label: "CATEGORY", val: res.cat, gold: false },
                { label: "IDEAL WEIGHT", val: res.ideal + " kg", gold: false },
                { label: "DAILY CALORIES", val: res.tdee + " kcal*", gold: false },
              ].map(({ label, val, gold }) => (
                <div key={label} style={{ padding: "16px", borderLeft: `3px solid ${GOLD}`, background: GOLD + "08" }}>
                  <div style={{ color: GOLD + "99", fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.3em", marginBottom: 6 }}>{label}</div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(1.6rem,4vw,2.2rem)", color: gold ? GOLD : "white", lineHeight: 1 }}>{val}</div>
                </div>
              ))}
            </div>
            {res.tdee && <p style={{ color: "#666", fontSize: "0.75rem", marginTop: "1rem", fontStyle: "italic" }}>* Estimated daily calories to achieve your selected goal.</p>}
          </SlideIn>
        )}
      </div>
      <style>{`
        @media (max-width: 768px) {
          .bmi-btn-container button {
            flex-direction: row !important;
            min-height: auto !important;
            height: auto !important;
            padding: 15px !important;
            width: 100%;
          }
          .bmi-btn-container button span {
            display: inline-block !important;
          }
          .bmi-btn-container button div {
            height: auto !important;
            width: 10px;
          }
        }
      `}</style>
    </section>
  );
}

/* ── REEL EMBED ───────────────────────────────────────── */
function ReelEmbed({ reelId, localVideo }) {
  return (
    <a
      href={`https://www.instagram.com/reel/${reelId}/`}
      target="_blank"
      rel="noreferrer"
      style={{
        textDecoration: "none",
        width: "100%",
        height: "100%",
        background: "#000",
        overflow: "hidden",
        display: "block",
        position: "relative",
        cursor: "pointer"
      }}
    >
      {/* Premium Instagram Gradient Border */}
      <div style={{
        position: "absolute",
        inset: 0,
        padding: "2.5px",
        background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
        borderRadius: "24px",
        zIndex: 0
      }} />

      <div style={{
        position: "relative",
        zIndex: 1,
        width: "calc(100% - 5px)",
        height: "calc(100% - 5px)",
        margin: "2.5px",
        background: "#000",
        borderRadius: "22px",
        overflow: "hidden"
      }}>
        {/* LOCAL VIDEO AS BACKGROUND PREVIEW (No IG Embed) */}
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <video
            src={localVideo}
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.6) grayscale(20%) saturate(1.2)"
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
        </div>

        {/* CUSTOM WATCH BUTTON - Centered */}
        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
            transition: "all 0.3s"
          }}>
            <div style={{
              width: 80,
              height: 80,
              background: "linear-gradient(45deg, #f09433, #bc1888)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 40px rgba(188,24,136,0.5)",
              transition: "all 0.3s ease"
            }}>
              <FaInstagram style={{ color: "white" }} size={40} />
            </div>
          </div>
        </div>

        {/* Brand Tag */}
        <div style={{
          position: "absolute",
          bottom: 25,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 5
        }}>
          <div style={{
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(8px)",
            padding: "6px 20px",
            borderRadius: "100px",
            border: `1px solid ${GOLD}44`,
            color: GOLD,
            fontSize: "0.8rem",
            fontWeight: 800,
            letterSpacing: "0.15em",
            textTransform: "uppercase"
          }}>STARK FITNESS BTM</div>
        </div>
      </div>
    </a>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════════ */
export default function App() {
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(0);
  const [showAllServices, setShowAllServices] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [selectedReels, setSelectedReels] = useState([]);

  /* global document */

  useEffect(() => {
    // Pick 3 random reels
    const shuffledReels = [...REEL_REVIEWS].sort(() => 0.5 - Math.random());
    setSelectedReels(shuffledReels.slice(0, 3));

    const revTimer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 4000);

    return () => clearInterval(revTimer);
  }, []);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  });

  const [wide, setWide] = useState(window.innerWidth >= 768);
  useEffect(() => {
    const fn = () => setWide(window.innerWidth >= 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const px = "clamp(1rem,5vw,5rem)";
  const sec = "clamp(3rem,8vw,7rem)";

  // Form handler
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    const whatsappMessage = `*New Contact Form Submission*\n\n*Name:* ${formData.name}\n*Mobile:* ${formData.mobile}\n*Email:* ${formData.email}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/919916599850?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Gallery navigation
  const nextGallery = () => {
    setGalleryIndex((prev) => (prev + 1) % GALLERY.length);
  };

  const prevGallery = () => {
    setGalleryIndex((prev) => (prev - 1 + GALLERY.length) % GALLERY.length);
  };

  // Get 4 images to display
  const getDisplayImages = () => {
    const images = [];
    for (let i = 0; i < 4; i++) {
      const index = (galleryIndex + i) % GALLERY.length;
      images.push(GALLERY[index]);
    }
    return images;
  };


  const getVisibleReviews = () => {
    const res = [];
    const count = wide ? 3 : 1;
    for (let i = 0; i < count; i++) {
      const idx = (reviewIndex + i) % REVIEWS.length;
      res.push(REVIEWS[idx]);
    }
    return res;
  };

  return (
    <div style={{ background: "#0a0a0a", fontFamily: "'Rajdhani',sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@500;600;700&display=swap');
        @keyframes marquee  { from{transform:translateX(0)}    to{transform:translateX(-50%)} }
        @keyframes marqueeR { from{transform:translateX(-50%)} to{transform:translateX(0)}   }
        @keyframes spin     { from{transform:rotate(0deg)}     to{transform:rotate(360deg)}  }
        @keyframes goldPulse{ 0%,100%{box-shadow:0 0 0 0 rgba(245,197,24,.45)} 50%{box-shadow:0 0 40px 14px rgba(245,197,24,.08)} }
        @keyframes heroFloat{ 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes fadeSlideLeft  { from{opacity:0;transform:translateX(-60px)} to{opacity:1;transform:translateX(0)} }
        @keyframes flicker  { 0%,100%{opacity:1} 93%{opacity:.85} 95%{opacity:1} }
        * { box-sizing:border-box; margin:0; padding:0; }
        html, body { margin: 0; padding: 0; width: 100%; scroll-behavior: smooth; }
        #root { width: 100%; }
        section, div, header, footer { max-width: 100%; }
        img { max-width: 100%; height: auto; display: block; }
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#000} ::-webkit-scrollbar-thumb{background:${GOLD}}
        ::selection{background:${GOLD};color:#000}
        input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}
      `}</style>

      {/* SCANLINES */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 999,
        backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.025) 2px,rgba(0,0,0,.025) 4px)",
        animation: "flicker 10s infinite",
      }} />

      {/* ── TOP BAR ── */}
      <div style={{ background: GOLD, color: "#000", padding: "6px clamp(1rem,4vw,3rem)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
        <div style={{ display: "flex", gap: "clamp(0.5rem,3vw,2rem)", fontWeight: 900, fontSize: "clamp(0.6rem,1.5vw,0.75rem)", letterSpacing: "0.15em", textTransform: "uppercase", flexWrap: "wrap" }}>
          <span>✉ starkfitnessbengaluru@gmail.com</span>
          <span>✆ +91 99165 99850</span>
        </div>
        <span style={{ fontWeight: 900, fontSize: "clamp(0.6rem,1.5vw,0.75rem)", letterSpacing: "0.15em", textTransform: "uppercase" }}>MON–SUN: 6AM – 10PM</span>
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: scrollY > 80 ? "rgba(5,5,5,0.97)" : "#050505",
        borderBottom: `1px solid ${GOLD}22`,
        backdropFilter: "blur(20px)", transition: "background 0.3s",
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: `clamp(10px,2vw,18px) ${px}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/gymimages/gymlogo.jpg" alt="S" style={{ width: 42, height: 42, borderRadius: "50%", border: `2px solid ${GOLD}`, objectFit: "cover", flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(1rem,2.5vw,1.4rem)", letterSpacing: "0.08em", lineHeight: 1 }}>STARK FITNESS</div>
              <div style={{ color: GOLD, fontWeight: 900, fontSize: "clamp(0.55rem,1vw,0.65rem)", letterSpacing: "0.4em" }}>STUDIO</div>
            </div>
          </div>

          {wide && (
            <div style={{ display: "flex", gap: "clamp(1.5rem,3vw,3rem)" }}>
              {[{ name: "HOME", id: "home" }, { name: "ABOUT", id: "about" }, { name: "SERVICES", id: "services" }, { name: "CONTACT", id: "contact" }].map((item, i) => (
                <button key={item.name} onClick={() => {
                  setActiveNav(i);
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }} style={{
                  fontFamily: "'Bebas Neue',sans-serif", background: "none", border: "none", cursor: "pointer",
                  color: activeNav === i ? GOLD : "#666",
                  fontSize: "clamp(0.8rem,1.5vw,1rem)", letterSpacing: "0.18em",
                  position: "relative", paddingBottom: 4,
                }}>
                  {item.name}
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: GOLD, transform: activeNav === i ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform 0.3s" }} />
                </button>
              ))}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {wide && (
              <button onClick={() => {
                window.open('https://wa.me/919916599850', '_blank');
              }} style={{
                background: GOLD, color: "#000", fontFamily: "'Bebas Neue',sans-serif",
                fontSize: "clamp(0.7rem,1.2vw,0.9rem)", letterSpacing: "0.2em", fontWeight: 900,
                padding: "clamp(8px,1.2vw,12px) clamp(16px,2vw,28px)", border: "none", cursor: "pointer",
                clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
                transition: "filter 0.2s", textTransform: "uppercase",
              }}
                onMouseEnter={e => e.target.style.filter = "brightness(1.15)"}
                onMouseLeave={e => e.target.style.filter = "brightness(1)"}>
                JOIN NOW
              </button>
            )}
            {!wide && (
              <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: GOLD, fontSize: "1.8rem" }}>☰</button>
            )}
          </div>
        </div>

        {!wide && menuOpen && (
          <div style={{ padding: `0 ${px} 1rem`, borderTop: `1px solid ${GOLD}22`, display: "flex", flexDirection: "column" }}>
            {[{ name: "HOME", id: "home" }, { name: "ABOUT", id: "about" }, { name: "SERVICES", id: "services" }, { name: "CONTACT", id: "contact" }].map((item) => (
              <button key={item.name} onClick={() => {
                setMenuOpen(false);
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }} style={{ textAlign: "left", fontFamily: "'Bebas Neue',sans-serif", background: "none", border: "none", borderBottom: "1px solid #111", padding: "14px 0", color: "#888", fontSize: "1.2rem", letterSpacing: "0.18em", cursor: "pointer" }}
                onMouseEnter={e => e.target.style.color = GOLD}
                onMouseLeave={e => e.target.style.color = "#888"}>{item.name}</button>
            ))}
          </div>
        )}
      </nav>

      {/* ══ HERO ══ */}
      <section id="home" style={{ position: "relative", minHeight: "100svh", display: "flex", alignItems: "center", background: "#000", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=85" alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.2, transform: `translateY(${scrollY * 0.25}px) scale(1.15)`, transition: "transform 0.1s linear" }} />

        <div style={{ position: "absolute", bottom: 0, left: "30%", width: "min(600px,80vw)", height: "min(600px,80vw)", borderRadius: "50%", background: GOLD, filter: "blur(160px)", opacity: 0.055, pointerEvents: "none" }} />

        {[{ l: "58%", w: 5, o: 0.1 }, { l: "63%", w: 2, o: 0.055 }, { r: "12%", w: 3, o: 0.07 }].map((ln, i) => (
          <div key={i} style={{ position: "absolute", width: ln.w, height: "200%", top: "-50%", left: ln.l, right: ln.r, background: `linear-gradient(to bottom,transparent,${GOLD},transparent)`, transform: "rotate(-18deg)", opacity: ln.o, pointerEvents: "none" }} />
        ))}

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1400, margin: "0 auto", padding: `clamp(4rem,10vw,8rem) ${px} clamp(2rem,5vw,4rem)`, width: "100%", textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", animation: "heroFloat 7s ease-in-out infinite" }}>
            {/* Left Side - Text Content */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "clamp(1rem,3vw,1.5rem)", animation: "fadeSlideLeft 1s ease both" }}>
                <div style={{ height: 1, width: 48, background: GOLD }} />
                <Badge>BTM's #1 Gym</Badge>
                <div style={{ height: 1, width: 48, background: GOLD }} />
              </div>

              {["STARK", "FITNESS", "STUDIO"].map((word, i) => (
                <div key={word} style={{ animation: `fadeSlideLeft 1s ease ${0.1 + i * 0.12}s both` }}>
                  <div style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: "clamp(3.5rem,18vw,14rem)",
                    lineHeight: 0.85,
                    color: i === 1 ? "transparent" : "white",
                    WebkitTextStroke: i === 1 ? `clamp(1px,0.3vw,3px) ${GOLD}` : "none",
                    marginBottom: i === 2 ? "clamp(1.5rem,4vw,2.5rem)" : 0,
                    textTransform: "uppercase",
                  }}>{word}</div>
                </div>
              ))}

              <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "clamp(0.75rem,2vw,1rem)", animation: "fadeSlideLeft 1s ease 0.5s both" }}>
                <button onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }} style={{
                  background: GOLD, color: "#000", fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: "clamp(0.85rem,2vw,1.1rem)", letterSpacing: "0.2em", fontWeight: 900,
                  padding: "clamp(12px,2vw,18px) clamp(1.5rem,4vw,3rem)", border: "none", cursor: "pointer",
                  clipPath: "polygon(14px 0%,100% 0%,calc(100% - 14px) 100%,0% 100%)",
                  animation: "goldPulse 2.5s infinite", textTransform: "uppercase",
                }}
                  onMouseEnter={e => e.target.style.filter = "brightness(1.15)"}
                  onMouseLeave={e => e.target.style.filter = "brightness(1)"}>
                  GET STARTED TODAY
                </button>
                <button onClick={() => {
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }} style={{
                  background: "transparent", color: GOLD, fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: "clamp(0.85rem,2vw,1.1rem)", letterSpacing: "0.2em", fontWeight: 900,
                  padding: "clamp(12px,2vw,18px) clamp(1.5rem,4vw,3rem)", border: `2px solid ${GOLD}44`, cursor: "pointer",
                  clipPath: "polygon(14px 0%,100% 0%,calc(100% - 14px) 100%,0% 100%)", textTransform: "uppercase",
                  transition: "all 0.3s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = GOLD + "11"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  VIEW PROGRAMS
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* ✅ SCROLL INDICATOR REMOVED */}
      </section>

      {/* ══ MARQUEE ══ */}
      <MarqueeBar items={NEW_MARQUEE} />

      {/* ══ STATS ══ */}
      <section style={{ background: GOLD, padding: `clamp(1.5rem,4vw,2.5rem) ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 0 }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ textAlign: "center", padding: "clamp(0.75rem,2vw,1.5rem) clamp(0.5rem,2vw,1rem)", borderRight: i < 3 ? "1px solid rgba(0,0,0,0.15)" : "none" }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", color: "#000", fontSize: "clamp(2rem,6vw,3.5rem)", lineHeight: 1 }}>
                <Counter end={s.display} suffix={s.suffix} decimal={s.decimal} />
              </div>
              <div style={{ fontWeight: 900, fontSize: "clamp(0.55rem,1.2vw,0.7rem)", letterSpacing: "0.3em", color: "rgba(0,0,0,0.5)", marginTop: 4, textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section id="about" style={{ background: "#050505", padding: `${sec} ${px}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", overflow: "hidden" }}>
          <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(8rem,20vw,18rem)", color: "transparent", WebkitTextStroke: `1px ${GOLD}07`, whiteSpace: "nowrap" }}>ABOUT</span>
        </div>

        <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: wide ? "1fr 1fr" : "1fr", gap: "clamp(2rem,6vw,5rem)", alignItems: "center", position: "relative", zIndex: 1 }}>
          <SlideIn from="left">
            <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 12 }}>◆ WHO WE ARE</p>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(2.2rem,7vw,5rem)", lineHeight: 0.9, marginBottom: "clamp(1rem,3vw,1.5rem)", textTransform: "uppercase" }}>
              IT'S OUR <span style={{ color: GOLD }}>HONOUR,</span><br />TO BE WITH YOU
            </h2>
            <p style={{ color: "#666", fontSize: "clamp(0.95rem,1.8vw,1.15rem)", lineHeight: 1.7, marginBottom: "clamp(1.5rem,3vw,2rem)", fontWeight: 500 }}>
              Stark Fitness Bengaluru is the premier gym in BTM Layout, offering top-notch cardio, free weight, and strength training services BTM Layout, Bengaluru. Our <strong style={{ color: GOLD }}>Stark Fitness centre</strong> features expert trainers who provide both personalised and group workout sessions. We specialise in lifestyle transformation, helping you become the best version of yourself. At Stark Fitness, we focus on more than just weight loss; our goal is to make you super fit. Our comprehensive services include personalised diet plans, and our trainers support you through every step of your fitness journey. For the best fitness packages in BTM Layout, 1st Stage, Bengaluru, choose <strong style={{ color: GOLD }}>Stark Fitness Bengaluru</strong>.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {["Join Us Today", "Our Story"].map((t, i) => (
                <button key={t} style={{
                  fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.2em", fontSize: "clamp(0.8rem,1.5vw,1rem)",
                  fontWeight: 900, textTransform: "uppercase", cursor: "pointer",
                  padding: "clamp(10px,1.5vw,14px) clamp(1.2rem,3vw,2rem)",
                  clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
                  background: i === 0 ? GOLD : "transparent",
                  color: i === 0 ? "#000" : GOLD,
                  border: i === 0 ? "none" : `2px solid ${GOLD}44`,
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.filter = "brightness(1.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.filter = "brightness(1)"; }}>
                  {t}
                </button>
              ))}
            </div>
          </SlideIn>

          <SlideIn from="right" delay={0.15}>
            <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden" }}>
              <video
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "clamp(280px,40vw,480px)", objectFit: "cover", clipPath: "polygon(0 0,100% 0,100% 82%,92% 100%,0 100%)" }}
              >
                <source src="/starkfitness/gymvideo.mp4" type="video/mp4" />
              </video>
              <div style={{ position: "absolute", bottom: "-12px", right: "-12px", width: "100%", height: "100%", border: `2px solid ${GOLD}33`, clipPath: "polygon(0 0,100% 0,100% 82%,92% 100%,0 100%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: "-2rem", left: "1.5rem", padding: "clamp(10px,2vw,18px)", borderLeft: `4px solid ${GOLD}`, background: "#050505" }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(1.3rem,3vw,2rem)" }}>2500 <span style={{ color: GOLD }}>SQ.FT</span></div>
                <div style={{ fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.2em", color: "#555", textTransform: "uppercase" }}>State of the Art Facility</div>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ══ MARQUEE REVERSE ══ */}
      <MarqueeBar reverse items={NEW_MARQUEE} />

      {/* ══ BMI CALCULATOR ══ */}
      <BMISection />

      {/* ══ SERVICES ══ */}
      <section id="services" style={{ background: "#080808", padding: `${sec} ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <SlideIn from="bottom">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "clamp(2rem,5vw,3.5rem)" }}>
              <div>
                <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ WHAT WE OFFER</p>
                <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(3rem,12vw,9rem)", lineHeight: 0.85, textTransform: "uppercase" }}>
                  WHY CHOOSE<br /><span style={{ color: GOLD }}>US</span>
                </h2>
              </div>
              {SERVICES.length > 4 && (
                <button onClick={() => setShowAllServices(!showAllServices)} style={{
                  fontFamily: "'Bebas Neue',sans-serif", color: GOLD, background: "transparent",
                  border: `2px solid ${GOLD}44`, fontSize: "clamp(0.75rem,1.5vw,0.9rem)",
                  letterSpacing: "0.2em", fontWeight: 900, padding: "clamp(8px,1.5vw,12px) clamp(1rem,2vw,1.5rem)",
                  cursor: "pointer", clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)", textTransform: "uppercase",
                  transition: "all 0.3s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = GOLD + "11"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  {showAllServices ? "VIEW LESS →" : "VIEW ALL →"}
                </button>
              )}
            </div>
          </SlideIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 4 }}>
            {(showAllServices ? SERVICES : SERVICES.slice(0, 4)).map((s, i) => (
              <ServiceCard key={i} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section id="gallery" style={{ background: "#050505", padding: `${sec} ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "clamp(2rem,5vw,4rem)" }}>
            <SlideIn from="bottom">
              <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ VISUAL TOUR</p>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(3rem,8vw,6rem)", lineHeight: 0.85, textTransform: "uppercase" }}>
                PHOTO<br /><span style={{ color: GOLD }}>GALLERY</span>
              </h2>
            </SlideIn>

            {/* MODERN HUD CONTROLS */}
            <SlideIn from="right">
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                  <div style={{ color: GOLD, fontFamily: "'Bebas Neue',sans-serif", fontSize: "2rem", lineHeight: 1 }}>
                    {(galleryIndex + 1).toString().padStart(2, '0')}
                  </div>
                  <div style={{ height: 2, width: 40, background: `${GOLD}33`, marginTop: 4, position: "relative" }}>
                    <div style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${((galleryIndex + 1) / GALLERY.length) * 100}%`,
                      background: GOLD,
                      transition: "width 0.4s ease"
                    }} />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  {[
                    { icon: <FaChevronLeft size={14} />, fn: prevGallery },
                    { icon: <FaChevronRight size={14} />, fn: nextGallery }
                  ].map((btn, i) => (
                    <button
                      key={i}
                      onClick={btn.fn}
                      style={{
                        width: 44,
                        height: 44,
                        background: "rgba(245,197,24,0.05)",
                        border: `1px solid ${GOLD}44`,
                        color: GOLD,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s",
                        clipPath: i === 0
                          ? "polygon(12px 0%, 100% 0%, 100% 100%, 0% 100%, 0% 12px)"
                          : "polygon(0% 0%, calc(100% - 12px) 0%, 100% 12px, 100% 100%, 0% 100%)"
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = GOLD;
                        e.currentTarget.style.color = "#000";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = "rgba(245,197,24,0.05)";
                        e.currentTarget.style.color = GOLD;
                      }}
                    >
                      {btn.icon}
                    </button>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "10px" }}>
            {getDisplayImages().map((img, i) => (
              <SlideIn key={`${galleryIndex}-${i}`} from={img.from} delay={i * 0.05}>
                <div style={{
                  position: "relative",
                  height: "clamp(300px, 40vw, 550px)",
                  overflow: "hidden",
                  cursor: "crosshair",
                  border: "1px solid rgba(255,255,255,0.03)"
                }}
                  onMouseEnter={e => {
                    const imgEl = e.currentTarget.querySelector('img');
                    if (imgEl) imgEl.style.transform = "scale(1.1) rotate(2deg)";
                  }}
                  onMouseLeave={e => {
                    const imgEl = e.currentTarget.querySelector('img');
                    if (imgEl) imgEl.style.transform = "scale(1) rotate(0deg)";
                  }}>
                  <img
                    src={img.img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)",
                      filter: "grayscale(20%) brightness(0.8)"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
                    opacity: 0,
                    transition: "opacity 0.3s"
                  }} />
                </div>
              </SlideIn>
            ))}
          </div>


        </div>
      </section>

      {/* ══ MARQUEE (RIGHT) ══ */}
      <MarqueeBar reverse={true} />

      {/* ══ EVENTS ══ */}
      <section id="events" style={{ background: "#050505", padding: `${sec} ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <SlideIn from="left">
            <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ UPCOMING</p>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(3rem,12vw,9rem)", lineHeight: 0.85, marginBottom: "clamp(2rem,5vw,4rem)", textTransform: "uppercase" }}>EVENTS</h2>
          </SlideIn>
          {EVENTS.map((ev, i) => (
            <SlideIn key={i} from={i % 2 === 0 ? "left" : "right"} delay={i * 0.08}>
              <a
                href={`https://wa.me/919916599850?text=Hi! I am interested in hearing more about the ${encodeURIComponent(ev.title)} event.`}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none" }}
              >
                <div style={{
                  display: "flex", alignItems: "center", gap: "clamp(1rem,3vw,2rem)",
                  padding: `clamp(0.75rem,2vw,1.25rem) 0`, borderBottom: "1px solid #1a1a1a",
                  cursor: "pointer", transition: "all 0.3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderBottomColor = GOLD + "44"; e.currentTarget.style.background = GOLD + "04"; e.currentTarget.style.paddingLeft = "12px"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderBottomColor = "#1a1a1a"; e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "0"; }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", color: GOLD + "25", fontSize: "clamp(2rem,5vw,3rem)", lineHeight: 1, width: "clamp(2.5rem,5vw,4rem)", flexShrink: 0 }}>{ev.num}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(1rem,2.5vw,1.6rem)", letterSpacing: "0.05em", textTransform: "uppercase", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ev.title}</div>
                  </div>
                  <div style={{ width: 32, height: 32, border: `1.5px solid ${GOLD}44`, display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, fontWeight: 900, fontSize: "0.8rem", flexShrink: 0 }}>→</div>
                </div>
              </a>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* ══ REEL TESTIMONIALS ══ */}
      <section id="reel-testimonials" style={{ background: "#0a0a0a", padding: `${sec} ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <SlideIn from="bottom">
            <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ MEMBER SUCCESS</p>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(3rem,12vw,9rem)", lineHeight: 0.85, marginBottom: "clamp(2rem,5vw,4rem)", textTransform: "uppercase" }}>
              CLIENT'S<br /><span style={{ color: GOLD }}>TESTIMONIAL</span>
            </h2>
          </SlideIn>

          <div style={{
            display: "grid",
            gridTemplateColumns: wide ? "repeat(3, 1fr)" : "1fr",
            gap: "1.5rem",
            maxWidth: 1100,
            margin: "0 auto"
          }}>
            {selectedReels.map((reel, i) => (
              <SlideIn key={reel.reelId} from="bottom" delay={i * 0.1}>
                <div style={{
                  background: "#000",
                  borderRadius: "20px",
                  overflow: "hidden",
                  border: `1px solid ${GOLD}15`,
                  position: "relative",
                  height: "clamp(380px, 50vh, 500px)",
                  boxShadow: `0 20px 40px rgba(0,0,0,0.8), 0 0 15px ${GOLD}03`
                }}>
                  <ReelEmbed reelId={reel.reelId} localVideo={reel.local} />
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ REVIEWS ══ */}
      <section id="reviews" style={{ background: "#050505", padding: `${sec} ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "clamp(3rem,8vw,5rem)" }}>
            <SlideIn from="bottom">
              <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ WHAT OUR MEMBERS SAY</p>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(3rem,8vw,6rem)", lineHeight: 0.9, textTransform: "uppercase", marginBottom: 20 }}>REAL TRANSFORMATION<br />FROM <span style={{ color: GOLD }}>REAL MEMBERS</span></h2>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 15, background: GOLD + "10", padding: "10px 20px", borderRadius: "40px", border: `1px solid ${GOLD}33` }}>
                <div style={{ display: "flex", color: GOLD, gap: 4 }}>
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                </div>
                <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem" }}>
                  4.8 / 5 <span style={{ color: GOLD + "99", fontWeight: 500, marginLeft: 8 }}>| Based on 98 Reviews</span>
                </div>
                <FaGoogle style={{ color: GOLD, marginLeft: 5 }} size={16} />
              </div>
            </SlideIn>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: wide ? "repeat(3, 1fr)" : "1fr", gap: "2rem" }}>
              {getVisibleReviews().map((review, i) => (
                <SlideIn key={`${reviewIndex}-${i}`} from="bottom" delay={i * 0.1}>
                  <div style={{
                    background: "#0a0a0a",
                    padding: "clamp(1.5rem,3vw,2.5rem)",
                    border: `1px solid ${GOLD}15`,
                    position: "relative",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD + "50"; e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.background = "#0f0f0f"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = GOLD + "15"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "#0a0a0a"; }}>
                    <div style={{ display: "flex", gap: 4, color: GOLD, marginBottom: 15 }}>
                      {[...Array(review.stars)].map((_, i) => <FaStar key={i} size={12} />)}
                    </div>
                    <p style={{ color: "#aaa", fontSize: "0.95rem", lineHeight: 1.6, fontStyle: "italic", marginBottom: 25, flex: 1 }}>"{review.text}"</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#000", fontSize: "1rem" }}>{review.name.charAt(0)}</div>
                      <div>
                        <div style={{ color: "white", fontWeight: 900, fontSize: "1rem", fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.05em" }}>{review.name}</div>
                        <div style={{ color: GOLD, fontSize: "0.6rem", fontWeight: 900, letterSpacing: "0.1em" }}>{review.tag}</div>
                      </div>
                    </div>
                  </div>
                </SlideIn>
              ))}
            </div>

          </div>

          <div style={{ textAlign: "center", marginTop: "4rem" }}>
            <a href="https://share.google/nsOfKXuZbk1w273p1" target="_blank" rel="noreferrer" style={{
              display: "inline-flex", alignItems: "center", gap: 10, background: "transparent", border: `2px solid ${GOLD}`, color: GOLD, padding: "12px 30px", fontWeight: 900, fontFamily: "'Bebas Neue',sans-serif", fontSize: "1rem", letterSpacing: "0.1em", textDecoration: "none", transition: "all 0.3s", clipPath: "polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)"
            }}
              onMouseEnter={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = "#000"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = GOLD; }}>
              VIEW MORE REVIEWS ON GOOGLE <FaGoogle size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ══ MARQUEE (LEFT) ══ */}
      <MarqueeBar reverse={false} />

      {/* ══ FACILITY RULES ══ */}
      <section style={{ background: "#080808", padding: `${sec} ${px}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: "50%", height: "100%", background: `radial-gradient(ellipse at 20% 50%,${GOLD}05 0%,transparent 65%)`, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SlideIn from="right">
            <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ GYM RULES</p>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(3rem,12vw,9rem)", lineHeight: 0.85, marginBottom: "clamp(2rem,5vw,4rem)", textTransform: "uppercase" }}>
              <span style={{ color: "white" }}>FACILITY</span><br />
              <span style={{ color: GOLD }}>RULES</span>
            </h2>
          </SlideIn>

          <div style={{ background: "#0a0a0a", border: `2px solid ${GOLD}20`, padding: "clamp(2rem,4vw,3rem)", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: GOLD }} />
            <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: GOLD }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: GOLD }} />
            <div style={{ position: "absolute", top: 0, right: 0, width: 3, height: "100%", background: GOLD }} />

            <SlideIn from="left" delay={0.1}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {FACILITY_RULES.map((rule, i) => (
                  <div key={i} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "clamp(12px,2vw,18px) clamp(16px,3vw,24px)",
                    background: i % 2 === 0 ? "transparent" : GOLD + "03",
                    borderLeft: `4px solid ${GOLD}`,
                    marginLeft: i % 2 === 0 ? 0 : "clamp(8px,2vw,16px)",
                    transition: "all 0.3s ease",
                    cursor: "default"
                  }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = GOLD + "08";
                      e.currentTarget.style.transform = "translateX(8px)";
                      e.currentTarget.style.borderLeftColor = GOLD;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = i % 2 === 0 ? "transparent" : GOLD + "03";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}>
                    <span style={{
                      color: GOLD,
                      fontWeight: 900,
                      fontSize: "clamp(1rem,2vw,1.4rem)",
                      minWidth: "clamp(24px,3vw,36px)",
                      textAlign: "center",
                      lineHeight: 1,
                      textShadow: `0 0 20px ${GOLD}40`
                    }}>◆</span>
                    <span style={{
                      color: "#fff",
                      fontSize: "clamp(0.95rem,1.5vw,1.1rem)",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      lineHeight: 1.4,
                      flex: 1
                    }}>{rule}</span>
                    <span style={{
                      color: GOLD + "40",
                      fontWeight: 900,
                      fontSize: "clamp(0.8rem,1.2vw,0.9rem)",
                      minWidth: "clamp(30px,3vw,40px)",
                      textAlign: "right",
                      fontFamily: "'Bebas Neue',sans-serif"
                    }}>{String(i + 1).padStart(2, '0')}</span>
                  </div>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </section >

      {/* ══ CONTACT ══ */}
      < section id="contact" style={{ background: "#080808", padding: `${sec} ${px}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 15% 60%,${GOLD}05 0%,transparent 50%)`, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SlideIn from="bottom">
            <p style={{ color: GOLD, fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.4em", marginBottom: 10 }}>◆ REACH US</p>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(3rem,12vw,9rem)", lineHeight: 0.85, marginBottom: "clamp(2rem,5vw,4rem)", textTransform: "uppercase" }}>
              GET IN<br /><span style={{ color: GOLD }}>TOUCH</span>
            </h2>
          </SlideIn>

          <div style={{ display: "grid", gridTemplateColumns: wide ? "1fr 1fr" : "1fr", gap: "clamp(2rem,6vw,5rem)" }}>
            <SlideIn from="left">
              <div style={{ marginBottom: "clamp(1.5rem,4vw,2.5rem)" }}>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", color: GOLD, fontSize: "clamp(1rem,2vw,1.4rem)", letterSpacing: "0.2em", marginBottom: "clamp(1rem,2vw,1.5rem)", paddingBottom: 12, borderBottom: `1px solid ${GOLD}22` }}>GYM HOURS</h3>
                {HOURS.map(([day, time]) => (
                  <div key={day} style={{ display: "flex", justifyContent: "space-between", padding: "clamp(8px,1.5vw,12px) 0", borderBottom: "1px solid #111" }}>
                    <span style={{ fontWeight: 700, color: "#555", fontSize: "clamp(0.8rem,1.5vw,0.95rem)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{day}</span>
                    <span style={{ fontWeight: 900, fontSize: "clamp(0.8rem,1.5vw,0.95rem)", color: time === "CLOSED" ? "#333" : GOLD }}>{time}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { label: "CALL", value: "+91 99165 99850", link: "tel:+919916599850" },
                  { label: "EMAIL", value: "starkfitnessbengaluru@gmail.com", link: "mailto:starkfitnessbengaluru@gmail.com" },
                  { label: "LOCATION", value: "Stark Fitness Bengaluru, Shop No 15, 1st Cross Rd, Tavarekere, Cashier Layout, 1st Stage, BTM Layout, Bengaluru, Karnataka 560029", link: "https://maps.google.com/?q=Stark+Fitness+Bengaluru,+Shop+No+15,+1st+Cross+Rd,+Tavarekere,+Cashier+Layout,+1st+Stage,+BTM+Layout,+Bengaluru,+Karnataka+560029" }
                ].map(({ label, value, link }) => (
                  <a key={label} href={link} target={label === "LOCATION" ? "_blank" : "_self"} rel="noreferrer" style={{ textDecoration: "none" }}>
                    <div style={{
                      padding: "clamp(10px,2vw,16px)",
                      borderLeft: `3px solid ${GOLD}`,
                      background: GOLD + "04",
                      transition: "all 0.3s ease",
                      cursor: "pointer"
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = GOLD + "08"; e.currentTarget.style.borderLeftColor = GOLD; }}
                      onMouseLeave={e => { e.currentTarget.style.background = GOLD + "04"; e.currentTarget.style.borderLeftColor = GOLD; }}>
                      <div style={{ color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: 4 }}>{label}</div>
                      <div style={{ color: "white", fontWeight: 600, fontSize: "clamp(0.8rem,1.5vw,0.95rem)", wordBreak: "break-word", transition: "color 0.2s" }}
                        onMouseEnter={e => e.target.style.color = GOLD}
                        onMouseLeave={e => e.target.style.color = "white"}>{value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(1.2rem,3vw,2rem)" }}>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: 8 }}>NAME</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="name"
                    style={{
                      width: "100%", background: "transparent", border: "none", borderBottom: `2px solid ${GOLD}33`,
                      color: "white", fontWeight: 700, fontSize: "clamp(0.95rem,2vw,1.15rem)", paddingBottom: 10, outline: "none",
                    }}
                    onFocus={e => e.target.style.borderBottomColor = GOLD}
                    onBlur={e => e.target.style.borderBottomColor = GOLD + "33"} />
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: 8 }}>MOBILE NO</label>
                  <input
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="mobile no"
                    style={{
                      width: "100%", background: "transparent", border: "none", borderBottom: `2px solid ${GOLD}33`,
                      color: "white", fontWeight: 700, fontSize: "clamp(0.95rem,2vw,1.15rem)", paddingBottom: 10, outline: "none",
                    }}
                    onFocus={e => e.target.style.borderBottomColor = GOLD}
                    onBlur={e => e.target.style.borderBottomColor = GOLD + "33"} />
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: 8 }}>EMAIL</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email"
                    style={{
                      width: "100%", background: "transparent", border: "none", borderBottom: `2px solid ${GOLD}33`,
                      color: "white", fontWeight: 700, fontSize: "clamp(0.95rem,2vw,1.15rem)", paddingBottom: 10, outline: "none",
                    }}
                    onFocus={e => e.target.style.borderBottomColor = GOLD}
                    onBlur={e => e.target.style.borderBottomColor = GOLD + "33"} />
                </div>
                <div>
                  <label style={{ display: "block", color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: 8 }}>MESSAGE</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="your message..."
                    rows={4}
                    style={{
                      width: "100%", background: "transparent", border: "none", borderBottom: `2px solid ${GOLD}33`,
                      color: "white", fontWeight: 700, fontSize: "clamp(0.95rem,2vw,1.15rem)", paddingBottom: 10, outline: "none", resize: "none",
                    }}
                    onFocus={e => e.target.style.borderBottomColor = GOLD}
                    onBlur={e => e.target.style.borderBottomColor = GOLD + "33"} />
                </div>
                <button
                  onClick={handleSubmit}
                  style={{
                    width: "100%", background: GOLD, color: "#000", fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: "clamp(1rem,2.5vw,1.3rem)", letterSpacing: "0.2em", fontWeight: 900,
                    padding: "clamp(14px,2.5vw,20px) 0", border: "none", cursor: "pointer",
                    clipPath: "polygon(14px 0%,100% 0%,calc(100% - 14px) 100%,0% 100%)",
                    transition: "filter 0.2s", textTransform: "uppercase",
                  }}
                  onMouseEnter={e => e.target.style.filter = "brightness(1.15)"}
                  onMouseLeave={e => e.target.style.filter = "brightness(1)"}>
                  SEND MESSAGE →
                </button>
              </div>
            </SlideIn>
          </div>
        </div>
      </section >

      {/* ══ FOOTER ══ */}
      < footer style={{ background: "#000", borderTop: `1px solid ${GOLD}18`, padding: `clamp(2.5rem,6vw,4rem) ${px}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: "clamp(2rem,5vw,3.5rem)", marginBottom: "clamp(2rem,4vw,3rem)" }}>
            <SlideIn from="left">
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", color: "white", fontSize: "clamp(2rem,5vw,3.5rem)", lineHeight: 1, marginBottom: 8 }}>
                ACHIEVE<br /><span style={{ color: GOLD }}>BALANCE</span>
              </div>
              <p style={{ fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.35em", color: GOLD + "55", textTransform: "uppercase" }}>EMBRACE POWER</p>
            </SlideIn>

            <SlideIn from="bottom" delay={0.1}>
              <h4 style={{ color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: "clamp(1rem,2vw,1.5rem)", paddingBottom: 8, borderBottom: `1px solid ${GOLD}22`, textTransform: "uppercase" }}>SERVICES</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["Personal Training", "Muscle Building", "Strength Training", "Weightloss Training", "Diet & Nutrition Planning", "Weight Loss & Fat Burn"].map(s => (
                  <a key={s} href="#" style={{ color: "#444", fontWeight: 700, fontSize: "clamp(0.75rem,1.3vw,0.85rem)", letterSpacing: "0.1em", textDecoration: "none", textTransform: "uppercase", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = GOLD}
                    onMouseLeave={e => e.target.style.color = "#444"}>{s}</a>
                ))}
              </div>
            </SlideIn>

            <SlideIn from="right" delay={0.2}>
              <h4 style={{ color: GOLD, fontWeight: 900, fontSize: "0.6rem", letterSpacing: "0.35em", marginBottom: "clamp(1rem,2vw,1.5rem)", paddingBottom: 8, borderBottom: `1px solid ${GOLD}22`, textTransform: "uppercase" }}>Contact</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, color: "#555", fontWeight: 600, fontSize: "clamp(0.8rem,1.3vw,0.9rem)" }}>
                <a href="tel:+919916599850" style={{ color: "#555", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = GOLD}
                  onMouseLeave={e => e.target.style.color = "#555"}>+91 99165 99850</a>
                <a href="mailto:starkfitnessbengaluru@gmail.com" style={{ color: "#555", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = GOLD}
                  onMouseLeave={e => e.target.style.color = "#555"}>starkfitnessbengaluru@gmail.com</a>
                <a href="https://maps.google.com/?q=Stark+Fitness+Bengaluru,+Shop+No+15,+1st+Cross+Rd,+Tavarekere,+Cashier+Layout,+1st+Stage,+BTM+Layout,+Bengaluru,+Karnataka+560029" target="_blank" rel="noreferrer" style={{ color: "#555", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = GOLD}
                  onMouseLeave={e => e.target.style.color = "#555"}>Stark Fitness Bengaluru, Shop No 15, 1st Cross Rd, Tavarekere, Cashier Layout, 1st Stage, BTM Layout, Bengaluru, Karnataka 560029</a>
              </div>
            </SlideIn>
          </div>

          <div style={{ borderTop: "1px solid #111", paddingTop: "clamp(1.5rem,3vw,2rem)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <p style={{ color: "#444", fontSize: "clamp(0.7rem,1.2vw,0.8rem)", fontWeight: 700 }}>© 2025 Stark Fitness Studio. All rights reserved.</p>
            <div style={{ display: "flex", gap: 15 }}>
              <a href="https://www.facebook.com/people/Stark-Fitness-Bengaluru/61559889514100/" target="_blank" rel="noreferrer" style={{
                width: 40, height: 40, background: "#111", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 18, textDecoration: "none", transition: "all 0.3s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = "black"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "white"; }}>
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/stark_fitness_bangalore/" target="_blank" rel="noreferrer" style={{
                width: 40, height: 40, background: "#111", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 18, textDecoration: "none", transition: "all 0.3s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = "black"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "white"; }}>
                <FaInstagram />
              </a>
              <a href="https://www.youtube.com/@StarkFitnessBengaluru" target="_blank" rel="noreferrer" style={{
                width: 40, height: 40, background: "#111", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 18, textDecoration: "none", transition: "all 0.3s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = "black"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "white"; }}>
                <FaYoutube />
              </a>
              <a href="https://wa.me/919916599850" target="_blank" rel="noreferrer" style={{
                width: 40, height: 40, background: "#111", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 18, textDecoration: "none", transition: "all 0.3s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = "black"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#111"; e.currentTarget.style.color = "white"; }}>
                <FaWhatsapp />
              </a>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {["Privacy Policy", "Terms & Conditions"].map(t => (
                <a key={t} href="#" style={{ color: "#444", fontSize: "clamp(0.7rem,1.2vw,0.8rem)", fontWeight: 700, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = GOLD}
                  onMouseLeave={e => e.target.style.color = "#444"}>{t}</a>
              ))}
            </div>
          </div>

          <div style={{ borderTop: "1px solid #0f0f0f", marginTop: "clamp(1rem,2vw,1.5rem)", paddingTop: "clamp(1rem,2vw,1.5rem)", textAlign: "center" }}>
            <a href="https://dev-studio-theta.vercel.app/" target="_blank" rel="noreferrer" style={{
              color: GOLD + "66", fontWeight: 900, fontSize: "0.65rem", letterSpacing: "0.25em",
              textDecoration: "none", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = GOLD; e.currentTarget.style.textShadow = `0 0 20px ${GOLD}55`; }}
              onMouseLeave={e => { e.currentTarget.style.color = GOLD + "66"; e.currentTarget.style.textShadow = "none"; }}>
              Designed & Developed by We4DevStudio
            </a>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FAB */}
      <a href="https://wa.me/919916599850" target="_blank" rel="noreferrer" style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 50,
        width: "clamp(48px,6vw,60px)", height: "clamp(48px,6vw,60px)",
        background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center",
        textDecoration: "none", borderRadius: "50%",
        animation: "goldPulse 2.5s infinite", boxShadow: "0 4px 30px rgba(37,211,102,0.33)",
        transition: "all 0.2s", color: "white", fontSize: "clamp(1.2rem,2.5vw,1.6rem)"
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 6px 40px rgba(37,211,102,0.5)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 30px rgba(37,211,102,0.33)"; }}>
        <FaWhatsapp />
      </a>
    </div>
  );
}
