import React from 'react';
import styled from "styled-components";

const StyledFooter = styled.footer`
  text-align: center;
  padding: 4rem 2rem;
  background: var(--bg);
  color: var(--text-sub);
  border-top: 1px solid var(--card-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
`;

export default function Footer() {
  return (
    <StyledFooter>
      <div style={{ fontWeight: 900, color: 'var(--text-main)', fontSize: '1.5rem' }}>GABRIELE</div>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href="#projects" style={{ color: 'inherit', textDecoration: 'none' }}>Progetti</a>
        <a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>Chi Sono</a>
        <a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contatti</a>
      </div>
      <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>
        © {new Date().getFullYear()} — Full-Stack Developer
      </p>
    </StyledFooter>
  );
}