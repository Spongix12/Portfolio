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
    --bg: #000000;
    --card-bg: #121212;
    --card-border: rgba(255, 255, 255, 0.1);
    --text-main: #ffffff;
    --text-sub: #a1a1a6;
    --accent: #818cf8;
    --pill: #1c1c1e;
  }

  body {
    background-color: var(--bg);
    margin: 0;
    font-family: 'SF Pro Display', -apple-system, sans-serif;
    color: var(--text-main);
    transition: all 0.3s ease;
  }
`;

const HeroSection = styled.section`
  padding: 120px 2rem 60px;
  display: flex;
  justify-content: center;
  min-height: 100vh;
  box-sizing: border-box;
`;

const BentoGrid = styled.div`
  display: grid;
  max-width: 1200px;
  width: 100%;
  /* Griglia 4 colonne */
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 160px;
  gap: 1.2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    display: flex;
    flex-direction: column;
  }
`;

const Card = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 32px;
  padding: 1.8rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 4px 20px rgba(0,0,0,0.02);
  position: relative;
`;

// --- ELEMENTI SPECIFICI ---

const BigAvatar = styled.div`
  width: 160px;
  height: 160px;
  border-radius: 40px;
  overflow: hidden;
  border: 5px solid var(--card-bg);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  margin-bottom: 1.5rem;
  
  img { width: 100%; height: 100%; object-fit: cover; }
`;

const Pill = styled.span`
  background: var(--pill);
  padding: 6px 14px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-main);
`;

export default function Layout() {
    const [theme] = useState('dark');

    return (
        <>
            <GlobalTheme />
            <HeroSection>
                <BentoGrid>

                    {/* 1. CARD IDENTITÀ (GRANDE) */}
                    <Card
                        style={{ gridColumn: 'span 2', gridRow: 'span 3' }}
                        whileHover={{ y: -5 }}
                    >
                        <div>
                            <BigAvatar>
                                <img src={miaFoto} alt="Gabriele" />
                            </BigAvatar>
                            <h1 style={{ fontSize: '3rem', margin: '0 0 0.5rem', fontWeight: 800, letterSpacing: '-2px' }}>
                                Gabriele
                            </h1>
                            <p style={{ fontSize: '1.2rem', color: 'var(--accent)', fontWeight: 600, margin: 0 }}>
                                Full-stack Developer
                            </p>
                        </div>
                        <p style={{ color: 'var(--text-sub)', lineHeight: 1.6, fontSize: '1.05rem' }}>
                            Studente alla <b>Steve Jobs Academy</b>. Appassionato di design system, performance web e animazioni fluide.
                        </p>
                    </Card>

                    {/* 2. CARD TECH STACK (ORIZZONTALE) */}
                    <Card style={{ gridColumn: 'span 2', gridRow: 'span 1' }}>
                        <p style={{ fontWeight: 800, fontSize: '0.8rem', opacity: 0.5, textTransform: 'uppercase' }}>Expertise</p>
                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            {['React', 'Next.js', 'TypeScript', 'Node.js', 'Framer'].map(t => <Pill key={t}>{t}</Pill>)}
                        </div>
                    </Card>

                    {/* 3. CARD STATS (HIGHLIGHT) */}
                    <Card style={{ background: 'var(--accent)', border: 'none', color: 'white' }}>
                        <p style={{ fontWeight: 700, margin: 0 }}>Progetti</p>
                        <h2 style={{ fontSize: '4rem', margin: 0, color: 'white' }}>12+</h2>
                    </Card>

                    {/* 4. CARD LOCATION */}
                    <Card>
                        <span style={{ fontSize: '2rem' }}>📍</span>
                        <div>
                            <h3 style={{ margin: 0 }}>Catania</h3>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-sub)' }}>Italy, GMT+1</p>
                        </div>
                    </Card>

                    {/* 5. CARD DISPONIBILITÀ (WIDE) */}
                    <Card style={{ gridColumn: 'span 2', background: 'var(--card-bg)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: 12, height: 12, background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 10px #22c55e' }} />
                            <p style={{ fontWeight: 700, margin: 0 }}>Disponibile per nuovi progetti</p>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-sub)', margin: '10px 0 0' }}>Hai un'idea? Creiamola insieme.</p>
                    </Card>

                </BentoGrid>
            </HeroSection>
        </>
    );
}