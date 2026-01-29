import React from 'react';
import styled from "styled-components";
import { motion } from "framer-motion";

const Wrapper = styled.section`
  padding: 8rem 1.5rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const BentoAbout = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const AboutCard = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  padding: 2.5rem;
  border-radius: 40px;
`;

export default function AboutPage() {
  return (
    <Wrapper>
      <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, letterSpacing: -3, marginBottom: '3rem' }}>CHI SONO</h2>
      <BentoAbout>
        <AboutCard style={{ gridColumn: 'span 2' }}>
          <p style={{ fontSize: '1.2rem', lineHeight: 1.6, margin: 0 }}>
            Sono uno sviluppatore <b>Full-Stack</b> con esperienza nello sviluppo di applicazioni web scalabili. 
            Il mio stack include <b>React, Node/Express, PostgreSQL, Docker e AWS</b>. 
            Amo trasformare idee complesse in prodotti solidi, testati e centrati sull'utente.
          </p>
        </AboutCard>
        <AboutCard>
          <h4 style={{ opacity: 0.5, margin: '0 0 10px' }}>FORMAZIONE</h4>
          <p style={{ fontWeight: 800, fontSize: '1.2rem', margin: 0 }}>Steve Jobs Academy</p>
          <p>Specializzazione Web & Cloud</p>
        </AboutCard>
        <AboutCard style={{ background: 'var(--accent)', color: 'white' }}>
          <h4 style={{ opacity: 0.8, margin: '0 0 10px' }}>OBIETTIVI</h4>
          <p style={{ fontWeight: 800, fontSize: '1.2rem', margin: 0 }}>Creare software che faccia la differenza.</p>
        </AboutCard>
      </BentoAbout>
    </Wrapper>
  );
}