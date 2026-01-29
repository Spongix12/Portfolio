import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { motion, useScroll, useSpring } from 'framer-motion';
import miaFoto from "../styles/1000328370.png";

const GlobalTheme = createGlobalStyle`
  :root {
    --bg: #f5f5f7; --card-bg: #ffffff; --card-border: rgba(0,0,0,0.05);
    --text-main: #1d1d1f; --text-sub: #6e6e73; --accent: #6366f1; --pill: #e5e5ea;
  }
  [data-theme='dark'] {
    --bg: #0b0b0b; --card-bg: #161617; --card-border: rgba(255,255,255,0.08);
    --text-main: #ffffff; --text-sub: #a1a1a6; --accent: #818cf8; --pill: #252529;
  }
  body { 
    background-color: var(--bg); color: var(--text-main); 
    margin: 0; font-family: 'SF Pro Display', -apple-system, sans-serif; 
    transition: background-color 0.4s ease;
  }
`;

const Section = styled.section`
  padding: clamp(4rem, 10vw, 8rem) 1.5rem;
  max-width: 1300px;
  margin: 0 auto;
`;

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 160px;
  gap: 1.5rem;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 600px) { display: flex; flex-direction: column; gap: 1rem; }
`;

const Card = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: clamp(30px, 5vw, 40px);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: 260px;
  gap: 1.5rem;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 600px) { display: flex; flex-direction: column; }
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

    return (
        <div>
            <GlobalTheme />
            <motion.div style={{ scaleX, position: 'fixed', top: 0, left: 0, right: 0, height: 4, background: 'var(--accent)', zIndex: 1000 }} />

            <Section>
                <BentoGrid>
                    <Card style={{ gridColumn: 'span 3', gridRow: 'span 2' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                            <img src={miaFoto} alt="Gabriele" style={{ width: 120, height: 120, borderRadius: 25, objectFit: 'cover' }} />
                            <div>
                                <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: 0, letterSpacing: -2 }}>GABRIELE</h1>
                                <p style={{ color: 'var(--text-sub)' }}>Full-Stack Developer @ Steve Jobs Academy</p>
                                <button onClick={() => {
                                    const nt = theme === 'light' ? 'dark' : 'light';
                                    setTheme(nt); document.documentElement.setAttribute('data-theme', nt);
                                }} style={{ padding: '8px 16px', borderRadius: 12, border: 'none', background: 'var(--pill)', cursor: 'pointer', color: 'var(--text-main)' }}>
                                    {theme === 'light' ? '🌙' : '☀️'}
                                </button>
                            </div>
                        </div>
                    </Card>
                    <Card style={{ background: 'var(--accent)', color: 'white' }}>
                        <h2 style={{ fontSize: '3rem', margin: 0 }}>12+</h2>
                        <p>Progetti</p>
                    </Card>
                    <Card>
                        <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>LOCAL TIME</p>
                        <h2 style={{ fontSize: '2rem', margin: 0 }}>{time}</h2>
                    </Card>
                </BentoGrid>
            </Section>

            <Section id="projects">
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', textAlign: 'center', marginBottom: '3rem' }}>PORTFOLIO</h2>
                <PortfolioGrid>
                    <Card style={{ gridColumn: 'span 4', gridRow: 'span 2', padding: 0 }}>
                        <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: 20, left: 20, zIndex: 2, color: 'white' }}>
                            <h3 style={{ margin: 0 }}>Back-End Systems</h3>
                        </div>
                    </Card>
                    <Card style={{ gridColumn: 'span 2', gridRow: 'span 2', padding: 0 }}>
                        <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: 20, left: 20, zIndex: 2, color: 'white' }}>
                            <h3 style={{ margin: 0 }}>Mobile Apps</h3>
                        </div>
                    </Card>
                </PortfolioGrid>
            </Section>
        </div>
    );
}