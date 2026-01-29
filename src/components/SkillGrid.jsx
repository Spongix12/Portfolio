import React, { useContext } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ThemeContext } from '../context/ThemeContext';

const SectionWrapper = styled.div`
  width: 100%;
  padding: 2rem 1rem;
  display: flex;
  justify-content: center;
  overflow: hidden; /* Evita scroll orizzontale della pagina intera */
`;

const ResponsiveContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 2rem 1rem;
  overflow-x: auto;
  width: 100%;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }

  /* TABLET: 2 colonne */
  @media (min-width: 640px) and (max-width: 1023px) {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    overflow-x: visible;
    gap: 2rem;
    padding: 2rem;
  }

  /* DESKTOP: 4 colonne sulla stessa riga */
  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    overflow-x: visible;
    max-width: 1300px;
    gap: 2rem;
    padding: 2.5rem;
  }
`;

const SkillCard = styled(motion.div)`
  /* Mobile default: card larghe che scrollano */
  flex: 0 0 85%; 
  scroll-snap-align: center;
  
  background: var(--surface);
  padding: 3rem 1.5rem;
  border-radius: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  /* OMBRE POTENZIATE LIGHT MODE */
  box-shadow: ${props => props.$isDark 
    ? '0 10px 30px rgba(0,0,0,0.5)' 
    : '0 25px 50px -12px rgba(0, 0, 0, 0.2), 0 15px 30px -15px rgba(0, 0, 0, 0.15)'}; 

  border: 2px solid ${props => props.$isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'};
  
  &:hover {
    @media (min-width: 1024px) {
      transform: translateY(-10px);
      box-shadow: ${props => props.$isDark 
        ? '0 20px 40px rgba(0,0,0,0.7)' 
        : '0 40px 80px -15px rgba(0, 0, 0, 0.3)'};
    }
  }

  @media (min-width: 640px) {
    flex: unset;
    width: 100%;
  }
`;

const CategoryIcon = styled.div`
  width: 70px;
  height: 70px;
  background: var(--accent);
  color: #fff;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.2rem;
  margin-bottom: 1.5rem;
  box-shadow: ${props => props.$isDark ? 'none' : '0 10px 20px -5px rgba(var(--accent-rgb), 0.4)'};
`;

const CategoryTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
  color: var(--text);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const TagContainer = styled.div`
  display: flex;
  flex-flow: row wrap; /* Lineare e flessibile */
  justify-content: center;
  gap: 0.6rem;
  width: 100%;
`;

const SkillTag = styled.span`
  background: ${props => props.$isDark ? 'rgba(255,255,255,0.08)' : '#ffffff'};
  color: var(--text);
  padding: 0.5rem 0.9rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 800;
  border: 2px solid ${props => props.$isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
  box-shadow: ${props => props.$isDark ? 'none' : '0 4px 8px rgba(0,0,0,0.05)'};
`;

export default function SkillsGrid() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  const skills = [
    { title: "Back-End", icon: "⚙️", items: ["Node.js", "Express", "Spring", "SQL"] },
    { title: "Front-End", icon: "🎨", items: ["React", "Next.js", "TS", "Sass"] },
    { title: "Mobile", icon: "📱", items: ["React Native", "Expo", "Ionic"] },
    { title: "Cloud", icon: "☁️", items: ["AWS", "Docker", "Git", "CI/CD"] }
  ];

  return (
    <SectionWrapper>
      <ResponsiveContainer>
        {skills.map((s, index) => (
          <SkillCard 
            key={index}
            $isDark={isDark}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <CategoryIcon $isDark={isDark}>{s.icon}</CategoryIcon>
            <CategoryTitle>{s.title}</CategoryTitle>
            <TagContainer>
              {s.items.map(item => (
                <SkillTag key={item} $isDark={isDark}>{item}</SkillTag>
              ))}
            </TagContainer>
          </SkillCard>
        ))}
      </ResponsiveContainer>
    </SectionWrapper>
  );
}