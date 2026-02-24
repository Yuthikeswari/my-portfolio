import { useState, useEffect, useRef } from "react";

const colors = {
  evergreen: "#253929",
  olivewood: "#2C3424",
  sage: "#6B7B5E",
  oliveLight: "#8A9B7A",
  milkglass: "#F7F6E4",
  parchment: "#EDE8D8",
  driftwood: "#D4C4A8",
  mahogany: "#774D31",
  mahoganyLight: "#9B6A47",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { background: #F7F6E4; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 1.1rem 4rem;
    display: flex; justify-content: space-between; align-items: center;
    background: rgba(37,57,41,0.97);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(212,196,168,0.12);
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem; font-weight: 700;
    color: #F7F6E4; letter-spacing: 0.14em;
  }
  .nav-links { display: flex; gap: 2.2rem; list-style: none; }
  .nav-links a {
    color: #D4C4A8; text-decoration: none;
    font-size: 0.78rem; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    transition: color 0.3s; cursor: pointer;
  }
  .nav-links a:hover, .nav-links a.active { color: #F7F6E4; }

  /* HERO */
  .hero {
    min-height: 100vh; background: #253929;
    display: flex; align-items: center;
    padding: 9rem 4rem 5rem; position: relative; overflow: hidden;
  }
  .hero-glow1 {
    position: absolute; width: 600px; height: 600px; border-radius: 50%;
    background: radial-gradient(circle, rgba(107,123,94,0.18) 0%, transparent 70%);
    top: -100px; right: -150px; pointer-events: none;
  }
  .hero-glow2 {
    position: absolute; width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(119,77,49,0.1) 0%, transparent 70%);
    bottom: -80px; left: 30%; pointer-events: none;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(212,196,168,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(212,196,168,0.04) 1px, transparent 1px);
    background-size: 55px 55px; pointer-events: none;
  }
  .hero-inner {
    position: relative; z-index: 1;
    display: grid; grid-template-columns: 1.1fr 1fr;
    align-items: center; gap: 4rem; width: 100%; max-width: 1200px;
  }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 0.6rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem; color: #D4C4A8;
    letter-spacing: 0.18em; text-transform: uppercase;
    margin-bottom: 1.4rem;
    animation: fadeUp 0.8s ease 0.2s both;
  }
  .hero-eyebrow::before {
    content: ''; width: 28px; height: 1px;
    background: #9B6A47; display: inline-block;
  }
  .hero-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3rem, 5.5vw, 5rem);
    font-weight: 700; line-height: 1.0;
    color: #F7F6E4; letter-spacing: 0.05em;
    margin-bottom: 0.5rem; white-space: nowrap;
    animation: fadeUp 0.8s ease 0.4s both;
  }
  .hero-role {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1rem, 2vw, 1.4rem);
    font-weight: 400; font-style: italic;
    color: #8A9B7A; margin-bottom: 1.6rem;
    animation: fadeUp 0.8s ease 0.55s both;
  }
  .hero-divider {
    width: 60px; height: 2px;
    background: linear-gradient(90deg, #774D31, transparent);
    margin-bottom: 1.6rem;
    animation: fadeUp 0.8s ease 0.65s both;
  }
  .hero-desc {
    font-size: 0.95rem; color: #D4C4A8;
    line-height: 1.9; max-width: 500px;
    margin-bottom: 2.5rem;
    animation: fadeUp 0.8s ease 0.75s both;
  }
  .hero-desc strong { color: #F7F6E4; font-weight: 500; }
  .hero-btns {
    display: flex; gap: 1rem; flex-wrap: wrap;
    animation: fadeUp 0.8s ease 0.9s both;
  }
  .btn-primary {
    padding: 0.85rem 2.2rem; background: #774D31; color: #F7F6E4;
    border: none; font-family: 'DM Sans', sans-serif;
    font-weight: 600; font-size: 0.8rem;
    letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; text-decoration: none; transition: all 0.3s;
  }
  .btn-primary:hover { background: #9B6A47; transform: translateY(-2px); box-shadow: 0 10px 28px rgba(119,77,49,0.35); }
  .btn-outline {
    padding: 0.85rem 2.2rem; background: transparent; color: #F7F6E4;
    border: 1px solid rgba(247,246,228,0.25);
    font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 0.8rem;
    letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; text-decoration: none; transition: all 0.3s;
  }
  .btn-outline:hover { border-color: #D4C4A8; color: #D4C4A8; transform: translateY(-2px); }

  /* Avatar Card */
  .hero-right { display: flex; justify-content: center; align-items: center; animation: fadeIn 1.2s ease 1.1s both; }
  .avatar-card {
    width: 280px; background: rgba(44,52,36,0.6);
    border: 1px solid rgba(212,196,168,0.15);
    padding: 3rem 2rem;
    display: flex; flex-direction: column; align-items: center; gap: 1.5rem;
    position: relative; backdrop-filter: blur(8px);
  }
  .avatar-card::before {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, #774D31, #6B7B5E, transparent);
  }
  .avatar-circle {
    width: 120px; height: 120px; border-radius: 50%;
    background: #2C3424; border: 2px solid rgba(212,196,168,0.2);
    display: flex; align-items: center; justify-content: center; position: relative;
  }
  .avatar-circle::after {
    content: ''; position: absolute; inset: -8px; border-radius: 50%;
    border: 1px dashed rgba(212,196,168,0.15);
    animation: spin 18s linear infinite;
  }
  .avatar-initials {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.5rem; font-weight: 700; color: #F7F6E4; letter-spacing: 0.05em;
  }
  .avatar-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem; font-weight: 600; color: #F7F6E4;
    letter-spacing: 0.1em; text-align: center;
  }
  .avatar-title { font-size: 0.73rem; color: #D4C4A8; font-family: 'JetBrains Mono', monospace; letter-spacing: 0.06em; text-align: center; }
  .avatar-stats {
    display: flex; gap: 1.5rem;
    border-top: 1px solid rgba(212,196,168,0.1);
    padding-top: 1.5rem; width: 100%; justify-content: center;
  }
  .astat { text-align: center; }
  .astat-n { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; font-weight: 700; color: #F7F6E4; display: block; }
  .astat-l { font-size: 0.65rem; color: #D4C4A8; letter-spacing: 0.08em; text-transform: uppercase; }

  /* SECTIONS */
  section { padding: 6rem 4rem; position: relative; z-index: 1; }
  .section-eyebrow {
    display: inline-flex; align-items: center; gap: 0.6rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem; color: #774D31;
    letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 0.8rem;
  }
  .section-eyebrow::before { content: ''; width: 20px; height: 1px; background: #774D31; display: inline-block; }
  .section-eyebrow.light { color: #D4C4A8; }
  .section-eyebrow.light::before { background: #D4C4A8; }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
    margin-bottom: 3rem; line-height: 1.15; color: #2C3424;
  }
  .section-title.light { color: #F7F6E4; }
  .divider { width: 50px; height: 2px; background: #774D31; margin-bottom: 3rem; opacity: 0.6; }

  /* ABOUT */
  .about-section { background: #EDE8D8; }
  .about-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 5rem; align-items: center; }
  .about-text p { font-size: 0.97rem; line-height: 2; color: #5a4a3a; margin-bottom: 1.4rem; }
  .about-text p strong { color: #253929; font-weight: 600; }
  .edu-card {
    background: #F7F6E4; border-left: 3px solid #774D31;
    padding: 1.8rem; margin-top: 2rem;
    box-shadow: 0 4px 20px rgba(44,52,36,0.06);
  }
  .edu-card h4 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.05rem; font-weight: 700; color: #253929;
    margin-bottom: 0.5rem; line-height: 1.5;
  }
  .edu-card p { font-size: 0.82rem; color: #7a6a5a; margin: 0; }
  .edu-card .cgpa { margin-top: 0.7rem; font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; color: #774D31; font-weight: 500; }
  .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
  .stat-box {
    background: #F7F6E4; border: 1px solid rgba(119,77,49,0.12);
    border-bottom: 3px solid #774D31;
    padding: 1.8rem; text-align: center;
    transition: transform 0.3s, box-shadow 0.3s;
    box-shadow: 0 2px 12px rgba(44,52,36,0.05);
  }
  .stat-box:hover { transform: translateY(-5px); box-shadow: 0 12px 32px rgba(44,52,36,0.1); }
  .stat-num { font-family: 'Cormorant Garamond', serif; font-size: 2.4rem; font-weight: 700; color: #253929; display: block; }
  .stat-label { font-size: 0.72rem; color: #6B7B5E; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0.4rem; }

  /* SKILLS */
  .skills-section { background: #F7F6E4; }
  .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(255px, 1fr)); gap: 1.8rem; }
  .skill-cat {
    background: #EDE8D8; border: 1px solid rgba(119,77,49,0.1);
    padding: 2rem; position: relative; overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .skill-cat::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, #774D31, transparent);
    transform: scaleX(0); transition: transform 0.3s; transform-origin: left;
  }
  .skill-cat:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(44,52,36,0.1); }
  .skill-cat:hover::before { transform: scaleX(1); }
  .skill-cat-title {
    font-family: 'JetBrains Mono', monospace; font-size: 0.7rem;
    color: #774D31; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 1.2rem;
  }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 0.55rem; }
  .tag {
    padding: 0.32rem 0.85rem; background: #F7F6E4;
    border: 1px solid rgba(107,123,94,0.2); color: #253929;
    font-size: 0.8rem; font-weight: 500; transition: all 0.25s; cursor: default;
  }
  .tag:hover { background: #253929; color: #F7F6E4; border-color: #253929; }
  .tag.java { background: #253929; border-color: #253929; color: #F7F6E4; font-weight: 600; }
  .tag.java:hover { background: #2C3424; }
  .tag.iot { background: #774D31; border-color: #774D31; color: #F7F6E4; font-weight: 600; }
  .tag.iot:hover { background: #9B6A47; }

  /* PROJECTS */
  .projects-section { background: #253929; }
  .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
  .project-card {
    background: rgba(44,52,36,0.7); border: 1px solid rgba(212,196,168,0.1);
    padding: 2.5rem; position: relative; overflow: hidden;
    transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s; cursor: default;
  }
  .project-card::before {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, #774D31, #6B7B5E, transparent);
    transform: scaleX(0); transition: transform 0.4s; transform-origin: left;
  }
  .project-card:hover { border-color: rgba(212,196,168,0.3); transform: translateY(-6px); box-shadow: 0 20px 48px rgba(0,0,0,0.25); }
  .project-card:hover::before { transform: scaleX(1); }
  .project-num {
    font-family: 'Cormorant Garamond', serif; font-size: 3.5rem; font-weight: 700;
    color: rgba(212,196,168,0.06); position: absolute; top: 1rem; right: 1.5rem; line-height: 1;
  }
  .project-tag {
    display: inline-block; font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem; color: #9B6A47;
    letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.8rem;
    border: 1px solid rgba(119,77,49,0.3); padding: 0.2rem 0.6rem;
  }
  .project-card h3 {
    font-family: 'Cormorant Garamond', serif; font-size: 1.2rem;
    color: #F7F6E4; margin-bottom: 1rem; line-height: 1.45;
  }
  .project-card p { font-size: 0.85rem; color: #D4C4A8; line-height: 1.9; margin-bottom: 1.5rem; opacity: 0.85; }
  .project-tech { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .tech-badge {
    padding: 0.25rem 0.65rem; background: transparent;
    border: 1px solid rgba(107,123,94,0.35); color: #8A9B7A;
    font-family: 'JetBrains Mono', monospace; font-size: 0.68rem;
    letter-spacing: 0.04em; transition: all 0.2s;
  }
  .tech-badge:hover { background: #6B7B5E; color: #F7F6E4; }

  /* EXPERIENCE */
  .exp-section { background: #D4C4A8; }
  .exp-section .section-eyebrow { color: #774D31; }
  .exp-section .section-eyebrow::before { background: #774D31; }
  .exp-section .section-title { color: #253929; }
  .timeline { position: relative; padding-left: 3rem; }
  .timeline::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 2px;
    background: linear-gradient(180deg, #774D31, rgba(119,77,49,0.1));
  }
  .timeline-item { position: relative; margin-bottom: 3rem; }
  .timeline-dot {
    position: absolute; left: -3rem; top: 0.4rem;
    width: 12px; height: 12px; background: #774D31; border-radius: 50%;
    transform: translateX(-5px); border: 2px solid #D4C4A8;
    box-shadow: 0 0 0 3px rgba(119,77,49,0.25);
  }
  .timeline-date { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: #774D31; letter-spacing: 0.12em; margin-bottom: 0.5rem; text-transform: uppercase; }
  .timeline-role { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; color: #253929; margin-bottom: 0.3rem; font-weight: 700; }
  .timeline-company { font-size: 0.88rem; color: #2C3424; font-weight: 600; margin-bottom: 1rem; }
  .timeline-desc { font-size: 0.87rem; color: #5a4a3a; line-height: 1.9; max-width: 680px; }

  /* CERTIFICATIONS */
  .cert-section { background: #2C3424; }
  .cert-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 1.4rem; }
  .cert-card {
    display: flex; align-items: flex-start; gap: 1rem; padding: 1.5rem;
    background: rgba(37,57,41,0.6); border: 1px solid rgba(212,196,168,0.1);
    transition: all 0.3s; position: relative; overflow: hidden;
  }
  .cert-card::after {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
    background: #774D31; transform: scaleY(0); transition: transform 0.3s; transform-origin: bottom;
  }
  .cert-card:hover { border-color: rgba(212,196,168,0.3); transform: translateX(4px); }
  .cert-card:hover::after { transform: scaleY(1); }
  .cert-icon {
    width: 34px; height: 34px; background: #774D31; display: flex;
    align-items: center; justify-content: center; flex-shrink: 0;
    font-size: 0.85rem; color: #F7F6E4;
  }
  .cert-card h4 { font-size: 0.86rem; color: #F7F6E4; font-weight: 500; line-height: 1.4; margin-bottom: 0.3rem; }
  .cert-card p { font-size: 0.74rem; color: #D4C4A8; font-family: 'JetBrains Mono', monospace; }

  /* CONTACT */
  .contact-section { background: #6B7B5E; }
  .contact-section .section-eyebrow { color: rgba(247,246,228,0.8); }
  .contact-section .section-eyebrow::before { background: rgba(247,246,228,0.6); }
  .contact-section .section-title { color: #F7F6E4; }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
  .contact-info p { font-size: 0.97rem; color: #F7F6E4; line-height: 1.85; margin-bottom: 2.5rem; opacity: 0.85; }
  .contact-details { display: flex; flex-direction: column; gap: 1rem; }
  .contact-item {
    display: flex; align-items: center; gap: 1rem; font-size: 0.87rem;
    color: #F7F6E4; text-decoration: none; transition: all 0.3s; opacity: 0.8;
  }
  .contact-item:hover { opacity: 1; color: #EDE8D8; }
  .contact-item-icon {
    width: 36px; height: 36px; background: rgba(37,57,41,0.4);
    border: 1px solid rgba(247,246,228,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem; flex-shrink: 0; color: #F7F6E4; transition: all 0.3s;
  }
  .contact-item:hover .contact-item-icon { background: #774D31; border-color: #774D31; }
  .contact-form { display: flex; flex-direction: column; gap: 1.2rem; }
  .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
  .form-label { font-size: 0.7rem; color: rgba(247,246,228,0.8); font-family: 'JetBrains Mono', monospace; letter-spacing: 0.12em; text-transform: uppercase; }
  .form-input, .form-textarea {
    background: rgba(37,57,41,0.4); border: 1px solid rgba(247,246,228,0.2);
    color: #F7F6E4; padding: 0.9rem 1.2rem;
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; outline: none;
    transition: border-color 0.3s; resize: none; width: 100%;
  }
  .form-input:focus, .form-textarea:focus { border-color: #D4C4A8; }
  .form-input::placeholder, .form-textarea::placeholder { color: rgba(247,246,228,0.35); }

  /* FOOTER */
  footer {
    background: #2C3424; border-top: 1px solid rgba(212,196,168,0.1);
    padding: 2.2rem 4rem; display: flex; justify-content: space-between;
    align-items: center;
  }
  .footer-brand { font-family: 'Cormorant Garamond', serif; font-size: 0.95rem; color: #F7F6E4; letter-spacing: 0.1em; }
  .footer-copy { font-size: 0.72rem; color: #D4C4A8; font-family: 'JetBrains Mono', monospace; }
  .footer-links { display: flex; gap: 1.5rem; }
  .footer-links a { color: #D4C4A8; text-decoration: none; font-size: 0.78rem; transition: color 0.3s; cursor: pointer; }
  .footer-links a:hover { color: #F7F6E4; }

  /* BACK TO TOP */
  .back-top {
    position: fixed; bottom: 2rem; right: 2rem;
    width: 42px; height: 42px; background: #774D31; color: #F7F6E4;
    border: none; cursor: pointer; font-size: 1.1rem;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.3s; z-index: 50; font-weight: 700;
  }
  .back-top:hover { background: #9B6A47; transform: translateY(-3px); }

  /* REVEAL */
  .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  /* ANIMATIONS */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .nav { padding: 1rem 1.5rem; }
    .nav-links { display: none; }
    section { padding: 4rem 2rem; }
    .hero { padding: 7rem 2rem 4rem; }
    .hero-inner { grid-template-columns: 1fr; }
    .hero-right { display: none; }
    .hero-name { white-space: normal; font-size: 2.8rem; }
    .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    footer { flex-direction: column; gap: 1rem; text-align: center; padding: 2rem; }
  }
`;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const handler = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "home";
      sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 130) current = s.id; });
      setActive(current);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return active;
}

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Portfolio() {
  useReveal();
  const active = useActiveSection();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navItems = ["home", "about", "skills", "projects", "experience", "certifications", "contact"];

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">YUTHIKESWARI S</div>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item}>
              <a className={active === item ? "active" : ""} onClick={() => scrollTo(item)}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-glow1" />
        <div className="hero-glow2" />
        <div className="hero-grid" />
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">Computer Science Engineer</div>
            <h1 className="hero-name">YUTHIKESWARI S</h1>
            <p className="hero-role">Developer &amp; Problem Solver</p>
            <div className="hero-divider" />
            <p className="hero-desc">
              A <strong>Computer Science student</strong> with programming skills in <strong>Python and Java</strong>, experienced in building scalable applications and backend-integrated systems. Passionate about <strong>problem solving, data structures, and software development</strong>.
            </p>
            <div className="hero-btns">
              <a className="btn-primary" onClick={() => scrollTo("projects")}>View My Projects</a>
              <a className="btn-outline" onClick={() => scrollTo("contact")}>Get In Touch</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="avatar-card">
              <div className="avatar-circle">
                <span className="avatar-initials">YS</span>
              </div>
              <div className="avatar-name">YUTHIKESWARI S</div>
              <div className="avatar-title">CSE Student · Panimalar Engineering College</div>
              <div className="avatar-stats">
                <div className="astat"><span className="astat-n">8.5</span><span className="astat-l">CGPA</span></div>
                <div className="astat"><span className="astat-n">4+</span><span className="astat-l">Projects</span></div>
                <div className="astat"><span className="astat-n">6+</span><span className="astat-l">Certs</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <div className="reveal">
          <div className="section-eyebrow">About Me</div>
          <h2 className="section-title">Who I Am</h2>
          <div className="divider" />
        </div>
        <div className="about-grid">
          <div className="about-text reveal">
            <p>I'm <strong>Yuthikeswari S</strong>, a Computer Science Engineering student with a strong passion for <strong>software development, problem-solving, and building practical applications</strong>. I love exploring how technology can solve real-world challenges.</p>
            <p>With hands-on experience in <strong>Java and Python</strong>, I've developed projects ranging from computer vision systems to IoT-based hardware solutions. I'm driven by curiosity, always learning, and constantly growing as a developer.</p>
            <div className="edu-card">
              <h4>🎓 Bachelor of Engineering — Computer Science & Engineering</h4>
              <p>Panimalar Engineering College, Chennai, India &nbsp;|&nbsp; 2023 – 2027</p>
              <div className="cgpa">CGPA: 8.5 / 10.0 (Current)</div>
            </div>
          </div>
          <div className="stats-grid reveal">
            {[["8.5","Current CGPA"],["4+","Projects Built"],["6+","Certifications"],["2027","Expected Grad"]].map(([n,l]) => (
              <div className="stat-box" key={l}>
                <span className="stat-num">{n}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section">
        <div className="reveal">
          <div className="section-eyebrow">Skills</div>
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="divider" />
        </div>
        <div className="skills-grid reveal">
          {[
            { title: "Programming Languages", tags: [["Java","java"],["Python",""]] },
            { title: "Java Ecosystem", tags: [["OOP with Java","java"],["Data Structures","java"],["Algorithms","java"],["Problem Solving","java"]] },
            { title: "Frameworks & Libraries", tags: [["TensorFlow",""],["Keras",""],["FastAPI",""],["Streamlit",""],["Pandas",""],["NumPy",""],["OpenCV",""]] },
            { title: "Hardware & IoT", tags: [["ESP32","iot"],["IoT Sensors","iot"],["Embedded Systems","iot"],["Computer Vision",""]] },
            { title: "Tools & Concepts", tags: [["Software Development",""],["Data Analysis",""],["Firebase",""],["Git & GitHub",""],["NLP",""]] },
          ].map(({ title, tags }) => (
            <div className="skill-cat" key={title}>
              <div className="skill-cat-title">{title}</div>
              <div className="skill-tags">
                {tags.map(([tag, cls]) => (
                  <span className={`tag ${cls}`} key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section">
        <div className="reveal">
          <div className="section-eyebrow light">Projects</div>
          <h2 className="section-title light">What I've Built</h2>
          <div className="divider" />
        </div>
        <div className="projects-grid">
          {[
            {
              num: "01", tag: "Computer Vision",
              title: "Food Expiry Prediction & Smart Notification System",
              desc: "A computer vision system predicting food freshness from images using CNNs, integrated with FastAPI and Twilio API for real-time SMS expiry alerts.",
              tech: ["Python","TensorFlow","FastAPI","Twilio API","OpenCV"]
            },
            {
              num: "02", tag: "Ed-Tech",
              title: "Inclusive Learning Companion",
              desc: "A software platform supporting children with learning differences — adaptive content, Text-to-Speech, Speech-to-Text, and a Firebase-backed progress dashboard.",
              tech: ["Python","Streamlit","Firebase","OpenCV","NLP"]
            },
            {
              num: "03", tag: "Computer Vision · Java OOP",
              title: "Vision-Based Gesture Recognition System",
              desc: "Real-time gesture recognition via live webcam using deep learning. Structured with Java OOP principles and custom data augmentation.",
              tech: ["Python","Java (OOP)","TensorFlow","OpenCV"]
            },
            {
              num: "04", tag: "IoT · AgriTech",
              title: "Terra Touch — Smart Glove for Soil & Leaf Health Monitoring",
              desc: "An IoT-based smart glove integrating soil sensors and a camera module with ESP32 to monitor soil moisture, pH, and temperature, and detect early-stage leaf diseases in nurseries and greenhouses.",
              tech: ["IoT","ESP32","Soil Sensors","Computer Vision","Embedded Systems"]
            },
          ].map((p) => (
            <div className="project-card reveal" key={p.num}>
              <div className="project-num">{p.num}</div>
              <div className="project-tag">{p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-tech">
                {p.tech.map((t) => <span className="tech-badge" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="exp-section">
        <div className="reveal">
          <div className="section-eyebrow">Experience</div>
          <h2 className="section-title">Work Experience</h2>
          <div className="divider" />
        </div>
        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="timeline-dot" />
            <div className="timeline-date">Nov 2025 — Jan 2026</div>
            <div className="timeline-role">Software Intern</div>
            <div className="timeline-company">Infosys</div>
            <p className="timeline-desc">
              Developed a content generation platform producing personalized, context-aware content across multiple formats — LinkedIn posts, ad copy, and professional emails — using an interactive Streamlit web app with a custom pipeline for tone, structure, and formatting control.
            </p>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="cert-section">
        <div className="reveal">
          <div className="section-eyebrow light">Certifications</div>
          <h2 className="section-title light">Certifications & Achievements</h2>
          <div className="divider" />
        </div>
        <div className="cert-grid reveal">
          {[
            ["✦","Python Programming","Udemy"],
            ["✦","Introduction to Machine Learning","NPTEL — Elite | 62%"],
            ["✦","Artificial Intelligence","Infosys"],
            ["✦","Deep Learning for Developers","Infosys"],
            ["★","Acquiring Data — Gold Certification","NASSCOM, Govt. of India | 81%"],
            ["★","Oracle Cloud Infrastructure Generative AI","Oracle — Certified Professional"],
          ].map(([icon, title, sub]) => (
            <div className="cert-card" key={title}>
              <div className="cert-icon">{icon}</div>
              <div><h4>{title}</h4><p>{sub}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="reveal">
          <div className="section-eyebrow">Contact</div>
          <h2 className="section-title">Get In Touch</h2>
          <div className="divider" />
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <p>I'm always open to new opportunities, collaborations, or just a good conversation about tech. Feel free to reach out!</p>
            <div className="contact-details">
              <a href="mailto:tsyuthika@gmail.com" className="contact-item">
                <div className="contact-item-icon">✉</div>tsyuthika@gmail.com
              </a>
              <a href="tel:+919962012439" className="contact-item">
                <div className="contact-item-icon">✆</div>+91 9962012439
              </a>
              <div className="contact-item">
                <div className="contact-item-icon">⌖</div>Chennai, Tamil Nadu, India
              </div>
              <a href="https://www.linkedin.com/in/yuthikeswari-s-ba14332b6" target="_blank" rel="noopener noreferrer" className="contact-item">
                <div className="contact-item-icon">in</div>LinkedIn — Yuthikeswari S
              </a>
              <a href="https://github.com/Yuthikeswari" target="_blank" rel="noopener noreferrer" className="contact-item">
                <div className="contact-item-icon">&lt;/&gt;</div>GitHub — Yuthikeswari
              </a>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input className="form-input" type="text" placeholder="e.g. John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="e.g. john@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" rows={5} placeholder="Write your message here..." />
            </div>
            <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-brand">YUTHIKESWARI S</div>
        <div className="footer-copy">© 2025 — All Rights Reserved</div>
        <div className="footer-links">
          <a onClick={() => scrollTo("home")}>Home</a>
          <a onClick={() => scrollTo("projects")}>Projects</a>
          <a onClick={() => scrollTo("contact")}>Contact</a>
        </div>
      </footer>

      {/* BACK TO TOP */}
      {showTop && (
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
      )}
    </>
  );
}