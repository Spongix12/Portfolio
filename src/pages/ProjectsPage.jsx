import styled from "styled-components";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/Projects";

// 1. Contenitore principale con scroll fluido
const PageWrapper = styled.section`
  max-width: 1400px; /* Un po' più ampio per monitor moderni */
  margin: 0 auto;
  padding: clamp(3rem, 8vw, 6rem) 1.5rem;
  min-height: 100vh;
`;

// 2. Header della pagina con linea di accento
const Header = styled.header`
  text-align: center;
  margin-bottom: clamp(3rem, 10vw, 5rem);
`;

const Title = styled(motion.h2)`
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 900;
  letter-spacing: -2px;
  margin: 0;
  background: linear-gradient(to right, var(--text-main), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  color: var(--text-sub);
  font-size: 1.1rem;
  margin-top: 1rem;
`;

// 3. Grid ottimizzata
const Grid = styled(motion.div)`
  display: grid;
  /* La magia del responsive: minmax gestisce la larghezza minima, 1fr quella massima */
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr; /* Singola colonna su mobile */
  }
`;

// Varianti per animazione di entrata (stagger effect)
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

export default function ProjectsPage() {
    return (
        <PageWrapper>
            <Header>
                <Title
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    Progetti recenti
                </Title>
                <Subtitle>Una selezione dei miei lavori più significativi.</Subtitle>
            </Header>

            <Grid
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {projects.map((p) => (
                    <motion.div key={p.id} variants={itemVariants}>
                        <ProjectCard {...p} />
                    </motion.div>
                ))}
            </Grid>

            {/* Fallback se non ci sono progetti */}
            {projects.length === 0 && (
                <p style={{ textAlign: 'center', opacity: 0.5 }}>Caricamento progetti...</p>
            )}
        </PageWrapper>
    );
}