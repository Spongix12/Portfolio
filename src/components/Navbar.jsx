import React, { useContext, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styled, { createGlobalStyle } from 'styled-components';

// --- 1. GLOBAL THEME ---
const GlobalTheme = createGlobalStyle`
  :root {
    --bg: #f5f5f7; --nav-bg: rgba(245, 245, 247, 0.8);
    --card-bg: #ffffff; --text: #1d1d1f; --accent: #6366f1;
    --accent-rgb: 99, 102, 241; --card-border: rgba(0, 0, 0, 0.05);
  }
  [data-theme='dark'] {
    --bg: #000000; --nav-bg: rgba(0, 0, 0, 0.8);
    --card-bg: #111111; --text: #ffffff; --accent: #818cf8;
    --accent-rgb: 129, 140, 248; --card-border: rgba(255, 255, 255, 0.1);
  }
  body {
    background-color: var(--bg); color: var(--text);
    transition: background 0.4s ease; margin: 0;
    font-family: 'Inter', sans-serif;
  }
`;

// --- 2. STYLED COMPONENTS ---

const StyledNav = styled.nav`
  position: fixed; top: 0; width: 100%; height: 75px;
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 5%; background-color: var(--nav-bg);
  backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px);
  z-index: 2000; border-bottom: 1px solid var(--card-border);
  box-sizing: border-box;
`;

const Logo = styled.div`
  font-weight: 900; font-size: 1.1rem; color: var(--accent);
  text-transform: uppercase; letter-spacing: 1px;
`;

const NavContainer = styled.div`
  display: flex; align-items: center; gap: 1rem;
`;

const NavigationToggle = styled.div`
  display: flex; align-items: center; background: var(--card-border);
  padding: 4px; border-radius: 100px;
  @media (max-width: 850px) { display: none; }
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none; color: var(--text); font-size: 0.75rem;
  font-weight: 700; text-transform: uppercase; padding: 0.6rem 1.4rem;
  border-radius: 100px; transition: all 0.3s ease; opacity: 0.6;
  &.active { opacity: 1; background: var(--accent); color: white; }
`;

const MobileMenuBtn = styled.button`
  display: none; background: none; border: none; color: var(--text);
  font-size: 1.5rem; cursor: pointer;
  @media (max-width: 850px) { display: block; }
`;

const ThemeButton = styled.button`
  background: var(--card-bg); border: 1px solid var(--card-border);
  color: var(--text); cursor: pointer; width: 40px; height: 40px;
  border-radius: 12px; display: flex; align-items: center; justify-content: center;
`;

// --- MOBILE OVERLAY ---
const MobileOverlay = styled.div`
  position: fixed; top: 0; left: 0; width: 100%; height: 100vh;
  background: var(--bg); z-index: 1500; display: flex;
  flex-direction: column; align-items: center; justify-content: center;
  gap: 2rem; transform: ${props => props.isOpen ? 'translateY(0)' : 'translateY(-100%)'};
  transition: transform 0.5s cubic-bezier(0.77, 0.2, 0.05, 1);
`;

const MobileNavLink = styled(NavLink)`
  font-size: 2rem; font-weight: 900; text-decoration: none; color: var(--text);
  &.active { color: var(--accent); }
`;

// --- 3. COMPONENTE ---

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Chiude il menu mobile al cambio pagina
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <GlobalTheme />
      <StyledNav>
        <Logo>GABRIELE.DEV</Logo>

        <NavContainer>
          <NavigationToggle>
            <StyledNavLink to="/" end>Home</StyledNavLink>
            <StyledNavLink to="/about">About</StyledNavLink>
            <StyledNavLink to="/projects">Projects</StyledNavLink>
            <StyledNavLink to="/contact">Contact</StyledNavLink>
          </NavigationToggle>

          <ThemeButton onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </ThemeButton>

          <MobileMenuBtn onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✕" : "☰"}
          </MobileMenuBtn>
        </NavContainer>
      </StyledNav>

      {/* Menu per Tablet e Smartphone */}
      <MobileOverlay isOpen={isOpen}>
        <MobileNavLink to="/" onClick={closeMenu} end>Home</MobileNavLink>
        <MobileNavLink to="/about" onClick={closeMenu}>About</MobileNavLink>
        <MobileNavLink to="/projects" onClick={closeMenu}>Projects</MobileNavLink>
        <MobileNavLink to="/contact" onClick={closeMenu}>Contact</MobileNavLink>
      </MobileOverlay>
    </>
  );
}