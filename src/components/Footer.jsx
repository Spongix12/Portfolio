import React from 'react';
import styled from "styled-components";

const StyledFooter = styled.footer`
  text-align: center;
  padding: 4rem 2rem;
  background: var(--bg);
  color: var(--text-sub);
  /* Usiamo lo stesso bordo leggero delle card */
  border-top: 1px solid var(--card-border);
  transition: all 0.4s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const FooterBrand = styled.div`
  font-weight: 800;
  color: var(--text-main);
  letter-spacing: -1px;
  font-size: 1.2rem;
`;

const Copyright = styled.p`
  font-size: 0.9rem;
  margin: 0;
  opacity: 0.7;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 1rem;

  a {
    color: var(--text-sub);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 600;
    transition: color 0.3s;

    &:hover {
      color: var(--accent);
    }
  }
`;

export default function Footer() {
    return (
        <StyledFooter>
            <FooterBrand>Gabriele</FooterBrand>

            <FooterLinks>
                <a href="#projects">Progetti</a>
                <a href="#skills">Skillset</a>
                <a href="#contact">Contatti</a>
            </FooterLinks>

            <Copyright>
                © {new Date().getFullYear()} — Made with ❤️ in Catania
            </Copyright>
        </StyledFooter>
    );
}