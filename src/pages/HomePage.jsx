import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { motion, useScroll, useSpring } from 'framer-motion';

import miaFoto from "../styles/1000328370.png";

const GlobalTheme = createGlobalStyle`
  :root {
    --bg: #f5f5f7;
    --card-bg: #ffffff;
    --card-border: rgba(0, 0, 0, 0.05);
    --text-main: #1d1d1f;
    --text-sub: #6e6e73;
    --accent: #6366f1;
    --pill: #e5e5ea;
  }

  [data-theme='dark'] {
    --bg: #0b0b0b;
    --card-bg: #161617;
    --card-border: rgba(255, 255, 255, 0.08);
    --text-main: #ffffff;
    --text-sub: #a1a1a6;
    --accent: #818cf8;
    --pill: #252529;
  }

  body {
    background-color: var(--bg);
    color: var(--text-main);
    transition: background-color 0.4s ease;
    margin: 0;
    font-family: 'SF Pro Display', -apple-system, sans-serif;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
`;

const PageContainer = styled.div`
  scroll-behavior: smooth;
`;

const ProgressBar = styled(motion.div)`
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: var(--accent);
  transform-origin: 0%;
  z-index: 2000;
`;

const Section = styled.section`
  padding: clamp(3rem, 10vw, 6rem) 1.5rem;
  max-width: 1300px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: clamp(2rem, 8vw, 4rem);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2rem, 8vw, 3.5rem);
  font-weight: 900;
  letter-spacing: -2px;
  text-transform: uppercase;
  margin: 0;
`;

const Underline = styled.div`
  width: 60px; height: 6px;
  background: var(--accent);
  margin-top: 1rem;
  border-radius: 10px;
`;

// --- GRID OTTIMIZZATA ---
const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: minmax(160px, auto);
  gap: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    display: flex;
    flex-direction: column;
  }
`;

const Card = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 32px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  height: 100%;
`;

const HeroCard = styled(Card)`
  grid-column: span 3;
  grid-row: span 2;
  flex-direction: row;
  gap: 2.5rem;
  text-align: left;
  align-items: center;

  @media (max-width: 1024px) {
    grid-column: span 2;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
    padding: 3rem 1.5rem;
  }
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: minmax(240px, auto);
  gap: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    display: flex;
    flex-direction: column;
  }
`;

const ProjectCard = styled(Card)`
  justify-content: flex-end;
  align-items: flex-start;
  text-align: left;
  padding: 2rem;
  min-height: 300px;
  
  &::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 80%);
    z-index: 1;
  }

  @media (max-width: 1024px) {
    grid-column: span 1 !important;
  }
`;

const ProjectImg = styled.img`
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; z-index: 0; transition: 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  ${ProjectCard}:hover & { transform: scale(1.05); }
`;

export default function HomePage() {
    const [theme, setTheme] = useState('dark');
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000);
        return () => clearInterval(timer);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <PageContainer>
            <GlobalTheme />
            <ProgressBar style={{ scaleX }} />

            {/* --- 1. HERO SECTION --- */}
            <Section>
                <BentoGrid>
                    <HeroCard>
                        <motion.div style={{ width: 180, height: 220, borderRadius: 24, overflow: 'hidden', flexShrink: 0, border: '4px solid var(--bg)' }}>
                            <img src={miaFoto} alt="Gabriele" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </motion.div>
                        <div style={{ width: '100%' }}>
                            <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: 2 }}>FULL-STACK DEVELOPER</span>
                            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: '0.5rem 0', fontWeight: 900, letterSpacing: -2 }}>GABRIELE</h1>
                            <p style={{ color: 'var(--text-sub)', fontSize: '1.1rem', maxWidth: 450, lineHeight: 1.4 }}>Studente alla Steve Jobs Academy. Trasformo idee in codice elegante.</p>
                            <button onClick={toggleTheme} style={{ marginTop: '1rem', padding: '12px 24px', borderRadius: 16, border: 'none', background: 'var(--pill)', cursor: 'pointer', color: 'var(--text-main)', fontWeight: 700 }}>
                                {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                            </button>
                        </div>
                    </HeroCard>

                    <Card style={{ background: 'var(--accent)', color: 'white' }}>
                        <h2 style={{ fontSize: '3rem', margin: 0 }}>12+</h2>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>PROGETTI</p>
                    </Card>

                    <Card>
                        <p style={{ fontSize: '0.7rem', opacity: 0.5, fontWeight: 800, marginBottom: 5 }}>LOCAL TIME</p>
                        <h2 style={{ fontSize: '2rem', margin: 0 }}>{time}</h2>
                    </Card>

                    <Card style={{ flexDirection: 'row', gap: 10 }}>
                        <div style={{ width: 10, height: 10, background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 10px #22c55e' }} />
                        <p style={{ fontWeight: 700, margin: 0 }}>Available</p>
                    </Card>

                    <Card style={{ flexDirection: 'row', gap: 10 }}>
                        <span style={{ fontSize: '1.2rem' }}>📍</span>
                        <p style={{ fontWeight: 700, margin: 0 }}>Catania, IT</p>
                    </Card>
                </BentoGrid>
            </Section>

            {/* --- 2. SKILLSET SECTION --- */}
            <Section>
                <SectionHeader>
                    <SectionTitle>Skillset</SectionTitle>
                    <Underline />
                </SectionHeader>
                <BentoGrid>
                    <Card style={{ gridColumn: 'span 2' }}>
                        <h4 style={{ marginBottom: '1.2rem', opacity: 0.6, fontSize: '0.8rem', letterSpacing: 1 }}>FRONT-END</h4>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer'].map(s => (
                                <span key={s} style={{ background: 'var(--pill)', padding: '8px 16px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>{s}</span>
                            ))}
                        </div>
                    </Card>
                    <Card style={{ gridColumn: 'span 2' }}>
                        <h4 style={{ marginBottom: '1.2rem', opacity: 0.6, fontSize: '0.8rem', letterSpacing: 1 }}>BACK-END</h4>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Node.js', 'Express', 'PostgreSQL', 'Java', 'Spring Boot'].map(s => (
                                <span key={s} style={{ background: 'var(--pill)', padding: '8px 16px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>{s}</span>
                            ))}
                        </div>
                    </Card>
                    <Card>
                        <span style={{ fontSize: '2rem', marginBottom: 10 }}>🎨</span>
                        <h4 style={{ margin: 0 }}>UI/UX</h4>
                        <span style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: 5 }}>Figma & Adobe CC</span>
                    </Card>
                    <Card>
                        <span style={{ fontSize: '2rem', marginBottom: 10 }}>📱</span>
                        <h4 style={{ margin: 0 }}>Mobile</h4>
                        <span style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: 5 }}>React Native</span>
                    </Card>
                    <Card style={{ gridColumn: 'span 2' }}>
                        <h4 style={{ marginBottom: '1.2rem', opacity: 0.6, fontSize: '0.8rem', letterSpacing: 1 }}>TOOLS</h4>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Git', 'Docker', 'AWS', 'Firebase', 'Vercel'].map(s => (
                                <span key={s} style={{ background: 'var(--pill)', padding: '8px 16px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600 }}>{s}</span>
                            ))}
                        </div>
                    </Card>
                </BentoGrid>
            </Section>

            {/* --- 3. PORTFOLIO SECTION --- */}
            <Section id="projects">
                <SectionHeader>
                    <SectionTitle>Portfolio</SectionTitle>
                    <Underline />
                </SectionHeader>
                <PortfolioGrid>
                    <ProjectCard style={{ gridColumn: 'span 4', gridRow: 'span 2' }}>
                        <ProjectImg src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200" />
                        <div style={{ position: 'relative', zIndex: 2, color: 'white' }}>
                            <h3 style={{ fontSize: '1.8rem', margin: 0 }}>Web Back-End</h3>
                            <p style={{ opacity: 0.8 }}>API REST scalabili con PostgreSQL.</p>
                        </div>
                    </ProjectCard>

                    <ProjectCard style={{ gridColumn: 'span 2', gridRow: 'span 2' }}>
                        <ProjectImg src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800" />
                        <div style={{ position: 'relative', zIndex: 2, color: 'white' }}>
                            <h3>Mobile Dev</h3>
                            <p style={{ opacity: 0.8 }}>Esperienze cross-platform.</p>
                        </div>
                    </ProjectCard>

                    <ProjectCard style={{ gridColumn: 'span 6', gridRow: 'span 1' }}>
                        <ProjectImg src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400" />
                        <div style={{ position: 'relative', zIndex: 2, color: 'white', display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <h3 style={{ margin: 0 }}>Enterprise Java Systems</h3>
                                <p style={{ margin: '5px 0 0', opacity: 0.8 }}>Microservizi robusti con Spring Boot.</p>
                            </div>
                            <button style={{ padding: '12px 25px', borderRadius: 15, border: 'none', background: 'white', fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' }}>VEDI ORA</button>
                        </div>
                    </ProjectCard>
                </PortfolioGrid>
            </Section>

            {/* --- 4. CONTACT CTA SECTION --- */}
            <Section>
                <BentoGrid>
                    <Card style={{ gridColumn: 'span 3', gridRow: 'span 2', background: 'var(--accent)', color: 'white', alignItems: 'flex-start', textAlign: 'left', padding: 'clamp(2rem, 5vw, 3.5rem)' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', margin: 0, fontWeight: 900, lineHeight: 1 }}>Lavoriamo insieme?</h2>
                        <p style={{ fontSize: '1.1rem', opacity: 0.9, margin: '1.5rem 0 2rem' }}>Hai un progetto? Parliamone e creiamo qualcosa di unico.</p>
                        <a href="mailto:info@esempio.it" style={{ background: 'white', color: 'black', padding: '15px 30px', borderRadius: 15, textDecoration: 'none', fontWeight: 800, display: 'inline-block' }}>Inizia ora</a>
                    </Card>
                    <Card whileHover={{ y: -5 }} style={{ gridColumn: 'span 1' }}>
                        <span style={{ fontSize: '2rem' }}>📅</span>
                        <p style={{ fontWeight: 700, margin: '10px 0 0' }}>Book a call</p>
                    </Card>
                    <Card whileHover={{ y: -5 }} style={{ gridColumn: 'span 1' }}>
                        <span style={{ fontSize: '2rem' }}>🔗</span>
                        <p style={{ fontWeight: 700, margin: '10px 0 0' }}>LinkedIn</p>
                    </Card>
                </BentoGrid>
            </Section>
        </PageContainer>
    );
}