import React from 'react';
import styled from "styled-components";
import { motion } from "framer-motion";

const PageWrapper = styled.div`
  background-color: var(--bg);
  min-height: 100vh;
  padding: 8rem 2rem;
  transition: all 0.4s ease;
`;

const BentoContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(160px, auto);
  gap: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    display: flex;
    flex-direction: column;
  }
`;

const InfoCard = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 40px;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.02);
`;

const Title = styled.h2`
  font-size: 3rem;
  font-weight: 900;
  letter-spacing: -2px;
  margin-bottom: 2rem;
  grid-column: span 3;
  @media (max-width: 900px) { grid-column: span 2; }
`;

const HighlightText = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  color: var(--text-main);
  margin: 0;
  b { color: var(--accent); }
`;

export default function AboutPage() {
    return (
        <PageWrapper>
            <BentoContainer>
                <Title>La mia storia</Title>

                {/* BIO PRINCIPALE */}
                <InfoCard 
                  style={{ gridColumn: "span 2", gridRow: "span 2" }}
                  whileHover={{ y: -5 }}
                >
                    <span style={{ fontSize: '2rem', marginBottom: '1rem' }}>👋</span>
                    <HighlightText>
                        Sono uno sviluppatore <b>full‑stack</b> appassionato di architetture pulite. 
                        Il mio percorso è iniziato con la curiosità di capire come funzionasse il web, 
                        ed oggi costruisco applicazioni scalabili utilizzando <b>React, Node.js e PostgreSQL</b>.
                        Amo trasformare idee complesse in prodotti solidi, testati e facili da usare.
                    </HighlightText>
                </InfoCard>

                {/* EDUCAZIONE */}
                <InfoCard whileHover={{ y: -5 }}>
                    <h4 style={{ margin: '0 0 10px', opacity: 0.6, fontSize: '0.8rem', letterSpacing: 1 }}>FORMAZIONE</h4>
                    <p style={{ fontWeight: 800, margin: 0 }}>Steve Jobs Academy</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-sub)' }}>Specializzazione Web & Cloud</p>
                </InfoCard>

                {/* FILOSOFIA */}
                <InfoCard whileHover={{ y: -5 }} style={{ background: 'var(--accent)', color: 'white', border: 'none' }}>
                    <p style={{ fontWeight: 800, fontSize: '1.4rem', margin: 0, lineHeight: 1.2 }}>
                        "Codice pulito, mente libera."
                    </p>
                </InfoCard>

                {/* EXTRA / HOBBY */}
                <InfoCard style={{ gridColumn: "span 3" }} whileHover={{ y: -5 }}>
                   <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '20px' }}>
                        <div style={{ textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '1.5rem' }}>🚀</span>
                            <span style={{ fontWeight: 700 }}>Scalabilità</span>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '1.5rem' }}>☁️</span>
                            <span style={{ fontWeight: 700 }}>Cloud Native</span>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '1.5rem' }}>🛡️</span>
                            <span style={{ fontWeight: 700 }}>Security</span>
                        </div>
                   </div>
                </InfoCard>
            </BentoContainer>
        </PageWrapper>
    );
}