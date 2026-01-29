import styled from "styled-components";

const Card = styled.article`
  border: 1px solid #eaeaea;
  border-radius: 8px;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
`;

const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
`;

export default function ProjectCard({ title, description, tech, image, demo, repo }) {
    return (
        <Card>
            {image && <img src={image} alt={title} style={{ width: "100%" }} />}
            <h3>{title}</h3>
            <p>{description}</p>

            <TechList>
                {tech.map(t => (
                    <li key={t}>⚙️ {t}</li>
                ))}
            </TechList>

            <div>
                {demo && (
                    <a href={demo} target="_blank" rel="noopener noreferrer">
                        Demo
                    </a>
                )}
                {repo && (
                    <>
                        {" | "}
                        <a href={repo} target="_blank" rel="noopener noreferrer">
                            Codice
                        </a>
                    </>
                )}
            </div>
        </Card>
    );
}
