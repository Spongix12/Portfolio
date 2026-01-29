import React, { useContext, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styled, { createGlobalStyle } from 'styled-components';

// --- 1. SINCRONIZZAZIONE GLOBALE DEI COLORI ---
const GlobalTheme = createGlobalStyle`
  :root {
    --bg: #f5f5f7;
    --nav-bg: rgba(245, 245, 247, 0.8);
    --card-bg: #ffffff;
    --text: #1d1d1f;
    --accent: #6366f1;
    --accent-rgb: 99, 102, 241;
    --card-border: rgba(0, 0, 0, 0.05);
  }

  [data-theme='dark'] {
    --bg: #000000;
    --nav-bg: rgba(0, 0, 0, 0.8);
    --card-bg: #111111;
    --text: #ffffff;
    --accent: #818cf8;
    --accent-rgb: 129, 140, 248;
    --card-border: rgba(255, 255, 255, 0.1);
  }

  body {
    background-color: var(--bg);
    color: var(--text);
    transition: background 0.4s ease, color 0.4s ease;
    margin: 0;
    font-family: 'Inter', -apple-system, sans-serif;
  }
`;

// --- 2. STYLED COMPONENTS ---

const StyledNav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  height: 75px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5%;
  background-color: var(--nav-bg);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  z-index: 1000;
  border-bottom: 1px solid var(--card-border);
  box-sizing: border-box;
`;

const Logo = styled.div`
  font-weight: 900;
  font-size: 1.3rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const NavContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

/* Il "Toggle" della navigazione: un contenitore a pillola */
const NavigationToggle = styled.div`
  display: flex;
  align-items: center;
  background: var(--card-border);
  padding: 4px;
  border-radius: 100px;
  border: 1px solid var(--card-border);

  @media (max-width: 850px) {
    display: none; /* Nascondi su mobile se necessario */
  }
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: var(--text);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 0.6rem 1.4rem;
  border-radius: 100px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0.6;

  &:hover {
    opacity: 1;
    background: rgba(var(--accent-rgb), 0.1);
  }

  &.active {
    opacity: 1;
    background: var(--accent);
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(var(--accent-rgb), 0.3);
  }
`;

const ThemeButton = styled.button`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  color: var(--text);
  cursor: pointer;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
  }
`;

// --- 3. COMPONENTE NAVBAR ---

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Effetto per sincronizzare l'attributo data-theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      <GlobalTheme />
      <StyledNav>
        <Logo>GABRIELE.DEV</Logo>

        <NavContainer>
          {/* Pulsanti di navigazione in stile Toggle Pill */}
          <NavigationToggle>
            <StyledNavLink to="/" end>Home</StyledNavLink>
            <StyledNavLink to="/about">About</StyledNavLink>
            <StyledNavLink to="/projects">Projects</StyledNavLink>
            <StyledNavLink to="/contact">Contact</StyledNavLink>
          </NavigationToggle>
          
          <ThemeButton onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </ThemeButton>
        </NavContainer>
      </StyledNav>
    </>
  );
}