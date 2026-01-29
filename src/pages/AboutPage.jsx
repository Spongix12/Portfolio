import React from 'react';
import styled from "styled-components";
import { motion } from "framer-motion";

const Wrapper = styled.section`
  /* Padding dinamico che si stringe su mobile */
  padding: clamp(4rem, 12vw, 8rem) 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  font-size: clamp(2.5rem, 10vw, 4.5rem);
  font-weight: 900;
  letter-spacing: -3px;
  margin-bottom: clamp(2rem, 5vw, 4rem);
  line-height: 1;
`;

const BentoAbout = styled.div`
  display: grid;
  /* Griglia flessibile: 2 colonne su desktop, 1 su mobile */
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const AboutCard = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  padding: clamp(1.5rem, 5vw, 2.5rem);
  border-radius: clamp(24px, 4vw, 40px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  /* Effetto glassmorphism leggero per profondità */
  backdrop-filter: blur(10px);
`;

const HighlightText = styled.p`
  font-size: clamp(1.1rem, 3vw, 1.4rem);
  line-height: 1.6;
  margin: 0;
  color: var(--text-main);

  b {
    color: var(--accent);
    font-weight: 800;
  }
`;

// Varianti per animazioni pulite
const cardAnim = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
};

export default function AboutPage() {
    return (
        <Wrapper>
            <Title
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                CHI SONO
            </Title>

            <BentoAbout>
                {/* Card Biografia: Occupa 2 colonne su desktop, 1 su mobile */}
                <AboutCard
                    {...cardAnim}
                    style={{ gridColumn: 'span 2' }}
                >
                    <HighlightText>
                        Sono uno sviluppatore <b>Full-Stack</b> con una forte passione per lo sviluppo di applicazioni web moderne e scalabili.
                        Il mio stack tecnologico si concentra su <b>React, Node.js, PostgreSQL e Docker</b>.
                        Il mio approccio al codice? Pulito, testato e sempre orientato alla migliore <b>User Experience</b> possibile.
                    </HighlightText>
                </AboutCard>

                {/* Card Formazione */}
                <AboutCard {...cardAnim} transition={{ delay: 0.1 }}>
                    <h4 style={{ opacity: 0.5, margin: '0 0 12px', fontSize: '0.8rem', letterSpacing: 1 }}>FORMAZIONE</h4>
                    <p style={{ fontWeight: 900, fontSize: '1.3rem', margin: 0, lineHeight: 1.2 }}>Steve Jobs Academy</p>
                    <p style={{ color: 'var(--text-sub)', marginTop: 8 }}>Specializzazione Web & Cloud</p>
                </AboutCard>

                {/* Card Obiettivi: Colore Accento per contrasto */}
                <AboutCard
                    {...cardAnim}
                    transition={{ delay: 0.2 }}
                    style={{ background: 'var(--accent)', color: 'white', border: 'none' }}
                >
                    <h4 style={{ opacity: 0.8, margin: '0 0 12px', fontSize: '0.8rem', letterSpacing: 1 }}>MISSIONE</h4>
                    <p style={{ fontWeight: 800, fontSize: '1.3rem', margin: 0, lineHeight: 1.2 }}>
                        Creare soluzioni digitali che semplificano la vita delle persone attraverso il codice.
                    </p>
                </AboutCard>

                {/* Card extra per bilanciare il bento (opzionale) */}
                <AboutCard {...cardAnim} transition={{ delay: 0.3 }} style={{ gridColumn: 'span 2', textAlign: 'center', padding: '1.5rem' }}>
                    <p style={{ margin: 0, opacity: 0.7, fontSize: '0.9rem' }}>
                        Attualmente basato a Catania, IT 🇮🇹 • Disponibile per progetti remoti.
                    </p>
                </AboutCard>
            </BentoAbout>
        </Wrapper>
    );
}