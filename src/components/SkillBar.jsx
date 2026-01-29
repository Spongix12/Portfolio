import styled from "styled-components";

const Bar = styled.div`
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  margin: 0.5rem 0;
`;

const Fill = styled.div`
  height: 8px;
  background: var(--accent);
  width: ${props => props.perc}%;
`;

export default function SkillBar({ name, perc }) {
    return (
        <div>
            <strong>{name}</strong>
            <Bar>
                <Fill perc={perc} />
            </Bar>
        </div>
    );
}
