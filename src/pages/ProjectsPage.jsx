import styled from "styled-components";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/Projects";

const Grid = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  padding: 2rem;
`;

export default function ProjectsPage() {
    return (
        <section>
            <h2 style={{ textAlign: "center" }}>Progetti recenti</h2>
            <Grid>
                {projects.map(p => (
                    <ProjectCard key={p.id} {...p} />
                ))}
            </Grid>
        </section>
    );
}
