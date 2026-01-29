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
  padding: 6rem 2rem;
  max-width: 1300px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2.5rem, 8vw, 4rem);
  font-weight: 900;
  letter-spacing: -3px;
  text-transform: uppercase;
  margin: 0;
`;

const Underline = styled.div`
  width: 60px; height: 6px;
  background: var(--accent);
  margin-top: 1rem;
  border-radius: 10px;
`;

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 160px;
  gap: 1.5rem;
  @media (max-width: 1100px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { display: flex; flex-direction: column; }
`;

const Card = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 40px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
`;


const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: 260px;
  gap: 1.5rem;
  @media (max-width: 1100px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { display: flex; flex-direction: column; }
`;

const ProjectCard = styled(Card)`
  justify-content: flex-end;
  align-items: flex-start;
  text-align: left;
  padding: 2.5rem;
  &::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
    z-index: 1;
  }
`;

const ProjectImg = styled.img`
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; z-index: 0; transition: 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  ${ProjectCard}:hover & { transform: scale(1.1); }
`;

// --- MAIN HOME PAGE ---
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
                    <Card style={{ gridColumn: 'span 3', gridRow: 'span 2', flexDirection: 'row', gap: '2.5rem', textAlign: 'left', alignItems: 'center' }}>
                        <motion.div style={{ width: 180, height: 250, borderRadius: 30, overflow: 'hidden', flexShrink: 0, border: '4px solid var(--bg)' }}>
                            <img src={miaFoto} alt="Gabriele" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </motion.div>
                        <div>
                            <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.8rem', letterSpacing: 2 }}>FULL-STACK DEVELOPER</span>
                            <h1 style={{ fontSize: '4rem', margin: '0.5rem 0', fontWeight: 900, letterSpacing: -3 }}>GABRIELE</h1>
                            <p style={{ color: 'var(--text-sub)', fontSize: '1.1rem', maxWidth: 400 }}>Studente alla Steve Jobs Academy. Trasformo idee in codice elegante.</p>
                            <button onClick={toggleTheme} style={{ marginTop: '1rem', padding: '10px 20px', borderRadius: 15, border: 'none', background: 'var(--pill)', cursor: 'pointer', color: 'var(--text-main)', fontWeight: 700 }}>
                                {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                            </button>
                        </div>
                    </Card>

                    <Card style={{ background: 'var(--accent)', color: 'white' }}>
                        <h2 style={{ fontSize: '3.5rem', margin: 0 }}>12+</h2>
                        <p style={{ fontWeight: 600 }}>PROGETTI</p>
                    </Card>

                    <Card>
                        <p style={{ fontSize: '0.7rem', opacity: 0.5, fontWeight: 800 }}>LOCAL TIME</p>
                        <h2 style={{ fontSize: '2.2rem', margin: 0 }}>{time}</h2>
                    </Card>

                    <Card>
                        <div style={{ width: 12, height: 12, background: '#22c55e', borderRadius: '50%', marginBottom: 10, boxShadow: '0 0 10px #22c55e' }} />
                        <p style={{ fontWeight: 700, margin: 0 }}>Available</p>
                    </Card>

                    <Card>
                        <span style={{ fontSize: '1.5rem' }}>📍</span>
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
                        <h4 style={{ marginBottom: '1rem', opacity: 0.6 }}>FRONT-END</h4>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer'].map(s => (
                                <span key={s} style={{ background: 'var(--pill)', padding: '8px 15px', borderRadius: 12, fontSize: '0.8rem', fontWeight: 600 }}>{s}</span>
                            ))}
                        </div>
                    </Card>
                    <Card style={{ gridColumn: 'span 2' }}>
                        <h4 style={{ marginBottom: '1rem', opacity: 0.6 }}>BACK-END</h4>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Node.js', 'Express', 'PostgreSQL', 'Java', 'Spring Boot'].map(s => (
                                <span key={s} style={{ background: 'var(--pill)', padding: '8px 15px', borderRadius: 12, fontSize: '0.8rem', fontWeight: 600 }}>{s}</span>
                            ))}
                        </div>
                    </Card>
                    <Card>
                        <span style={{ fontSize: '2rem' }}>🎨</span>
                        <h4>UI/UX</h4>
                        <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Figma & Adobe CC</span>
                    </Card>
                    <Card>
                        <span style={{ fontSize: '2rem' }}>📱</span>
                        <h4>Mobile</h4>
                        <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>React Native</span>
                    </Card>
                    <Card style={{ gridColumn: 'span 2' }}>
                        <h4 style={{ marginBottom: '1rem', opacity: 0.6 }}>TOOLS</h4>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['Git', 'Docker', 'AWS', 'Firebase', 'Vercel'].map(s => (
                                <span key={s} style={{ background: 'var(--pill)', padding: '8px 15px', borderRadius: 12, fontSize: '0.8rem', fontWeight: 600 }}>{s}</span>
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
                            <h3 style={{ fontSize: '2rem', margin: 0 }}>Web Back-End</h3>
                            <p>API REST scalabili con PostgreSQL.</p>
                        </div>
                    </ProjectCard>

                    <ProjectCard style={{ gridColumn: 'span 2', gridRow: 'span 2' }}>
                        <ProjectImg src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800" />
                        <div style={{ position: 'relative', zIndex: 2, color: 'white' }}>
                            <h3>Mobile Dev</h3>
                            <p>Esperienze cross-platform.</p>
                        </div>
                    </ProjectCard>

                    <ProjectCard style={{ gridColumn: 'span 6', gridRow: 'span 1' }}>
                        <ProjectImg src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400" />
                        <div style={{ position: 'relative', zIndex: 2, color: 'white', display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                            <div>
                                <h3>Enterprise Java Systems</h3>
                                <p>Microservizi robusti con Spring Boot.</p>
                            </div>
                            <button style={{ padding: '12px 25px', borderRadius: 15, border: 'none', background: 'white', fontWeight: 800, cursor: 'pointer' }}>VEDI ORA</button>
                        </div>
                    </ProjectCard>
                </PortfolioGrid>
            </Section>

            {/* --- 4. CONTACT CTA SECTION --- */}
            <Section>
                <BentoGrid style={{ gridAutoRows: '180px' }}>
                    <Card style={{ gridColumn: 'span 3', gridRow: 'span 2', background: 'var(--accent)', color: 'white', alignItems: 'flex-start', textAlign: 'left', padding: '3.5rem' }}>
                        <h2 style={{ fontSize: '3.5rem', margin: 0, fontWeight: 900 }}>Lavoriamo insieme?</h2>
                        <p style={{ fontSize: '1.2rem', opacity: 0.9, margin: '1rem 0 2rem' }}>Hai un progetto? Parliamone e creiamo qualcosa di unico.</p>
                        <a href="mailto:info@esempio.it" style={{ background: 'white', color: 'black', padding: '15px 30px', borderRadius: 15, textDecoration: 'none', fontWeight: 800 }}>Inizia ora</a>
                    </Card>
                    <Card whileHover={{ y: -5 }}>
                        <span style={{ fontSize: '2rem' }}>📅</span>
                        <p style={{ fontWeight: 700, margin: '10px 0 0' }}>Book a call</p>
                    </Card>
                    <Card whileHover={{ y: -5 }}>
                        <span style={{ fontSize: '2rem' }}>🔗</span>
                        <p style={{ fontWeight: 700, margin: '10px 0 0' }}>LinkedIn</p>
                    </Card>
                </BentoGrid>
            </Section>
        </PageContainer>
    );
}