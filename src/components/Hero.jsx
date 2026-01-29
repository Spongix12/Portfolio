import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from "styled-components";
import { motion } from "framer-motion";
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
    transition: all 0.4s ease;
    margin: 0;
    font-family: 'SF Pro Display', -apple-system, sans-serif;
  }
`;

const HeroSection = styled.section`
  padding: 120px 1.5rem 60px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  box-sizing: border-box;
`;

const BentoGrid = styled.div`
  display: grid;
  max-width: 1300px;
  width: 100%;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 160px;
  gap: 1.5rem;

  @media (max-width: 1100px) { 
    grid-template-columns: repeat(3, 1fr); 
  }
  
  @media (max-width: 768px) { 
    display: flex; 
    flex-direction: column;
    gap: 1rem;
  }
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
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
`;

const MainHeroCard = styled(Card)`
  grid-column: span 3;
  grid-row: span 2;
  flex-direction: row;
  gap: 3rem;
  text-align: left;
  align-items: center;
  justify-content: flex-start;

  @media (max-width: 1100px) {
    grid-column: span 3;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 3rem 2rem;
    gap: 2rem;
    height: auto;
  }
`;

const PortraitPhoto = styled(motion.div)`
  flex-shrink: 0;
  width: 180px; 
  height: 250px; 
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  border: 4px solid var(--card-bg);
  img { width: 100%; height: 100%; object-fit: cover; }

  @media (max-width: 768px) {
    width: 140px;
    height: 140px;
    border-radius: 50%; /* Diventa tonda su mobile per risparmiare spazio */
  }
`;

const SocialIcon = styled.a`
  width: 50px;
  height: 50px;
  border-radius: 15px;
  background: var(--pill);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-size: 1.2rem;
  color: var(--text-main);
  transition: 0.3s;
  &:hover { background: var(--accent); color: white; transform: translateY(-3px); }
`;

export default function Layout() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <GlobalTheme />
            <HeroSection>
                <BentoGrid>

                    {/* 1. HERO PRINCIPALE (MODIFICATA) */}
                    <MainHeroCard>
                        <PortraitPhoto whileHover={{ scale: 1.02 }}>
                            <img src={miaFoto} alt="Gabriele" />
                        </PortraitPhoto>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Full-stack Developer</span>
                            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: '0.5rem 0', fontWeight: 900, letterSpacing: '-3px' }}>Gabriele</h1>
                            <p style={{ color: 'var(--text-sub)', fontSize: '1.1rem', lineHeight: 1.4, maxWidth: '450px', margin: 0 }}>
                                Studente alla <b>Steve Jobs Academy</b>. Creo interfacce moderne e sistemi scalabili.
                            </p>
                        </div>
                    </MainHeroCard>

                    {/* 2. STATS */}
                    <Card style={{ background: 'var(--accent)', border: 'none', color: 'white' }}>
                        <span style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚀</span>
                        <h2 style={{ fontSize: '3.5rem', margin: 0, color: 'white', lineHeight: 1 }}>12+</h2>
                        <p style={{ fontWeight: 600, margin: '5px 0 0', fontSize: '0.8rem', opacity: 0.8 }}>PROGETTI</p>
                    </Card>

                    {/* 3. TIME */}
                    <Card>
                        <p style={{ fontWeight: 800, fontSize: '0.7rem', opacity: 0.5, letterSpacing: '1px', marginBottom: '10px' }}>LOCAL TIME</p>
                        <h2 style={{ fontSize: '2.2rem', margin: 0, fontWeight: 700 }}>{time}</h2>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-sub)', marginTop: '5px' }}>Catania, IT</p>
                    </Card>

                    {/* 4. TECH STACK */}
                    <Card style={{ gridColumn: 'span 2' }}>
                        <p style={{ fontWeight: 800, marginBottom: '1.2rem', fontSize: '0.7rem', opacity: 0.5, letterSpacing: '1px' }}>CORE STACK</p>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Figma'].map(t => (
                                <span key={t} style={{ background: 'var(--pill)', padding: '8px 16px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 600 }}>{t}</span>
                            ))}
                        </div>
                    </Card>

                    {/* 5. SOCIAL */}
                    <Card>
                        <p style={{ fontWeight: 800, marginBottom: '1.2rem', fontSize: '0.7rem', opacity: 0.5, letterSpacing: '1px' }}>CONNECT</p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <SocialIcon href="#">GH</SocialIcon>
                            <SocialIcon href="#">LN</SocialIcon>
                            <SocialIcon href="#">IG</SocialIcon>
                        </div>
                    </Card>

                    {/* 6. CURRENT PROJECT */}
                    <Card style={{ gridColumn: 'span 2', border: '1px solid var(--accent)' }}>
                        <span style={{ fontSize: '0.65rem', background: 'var(--accent)', color: 'white', padding: '4px 10px', borderRadius: '20px', fontWeight: 800 }}>WORKING ON</span>
                        <h3 style={{ margin: '15px 0 5px', fontSize: '1.4rem' }}>Portfolio Bento 2026</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-sub)', margin: 0 }}>Interfaccia immersiva con React e Framer.</p>
                    </Card>

                    {/* 7. DISPONIBILITÀ */}
                    <Card>
                        <div style={{ width: 12, height: 12, background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 12px #22c55e', marginBottom: '10px' }} />
                        <p style={{ fontWeight: 700, margin: 0 }}>Available</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-sub)', marginTop: '5px' }}>Freelance & Collaborazioni</p>
                    </Card>

                    {/* 8. EDUCATION */}
                    <Card>
                        <span style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🎓</span>
                        <p style={{ fontWeight: 700, fontSize: '0.9rem', margin: 0 }}>Steve Jobs Academy</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-sub)', marginTop: '3px' }}>Catania, 24/26</p>
                    </Card>

                </BentoGrid>
            </HeroSection>
        </>
    );
}