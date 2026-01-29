import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import styled from "styled-components";
import { motion } from "framer-motion";


const ContactWrapper = styled.div`
  background-color: var(--bg);
  min-height: 100vh;
  padding: 8rem 2rem;
  transition: all 0.4s ease;
`;

const BentoContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled(motion.div)`
  grid-column: span 2;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 40px;
  padding: 3rem;
  
  @media (max-width: 900px) { grid-column: span 1; }
`;

const SidePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InfoWidget = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 35px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  
  span { font-size: 1.5rem; }
  div h4 { margin: 0; font-size: 0.9rem; opacity: 0.6; }
  div p { margin: 0; font-weight: 700; font-size: 1rem; }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  label { font-weight: 700; font-size: 0.9rem; margin-bottom: -0.5rem; }

  input, textarea {
    background: var(--bg);
    border: 1px solid var(--card-border);
    border-radius: 15px;
    padding: 1rem;
    color: var(--text-main);
    font-family: inherit;
    transition: border-color 0.3s;

    &:focus {
      outline: none;
      border-color: var(--accent);
    }
  }

  input[type="submit"] {
    background: var(--accent);
    color: white;
    font-weight: 800;
    cursor: pointer;
    border: none;
    padding: 1.2rem;
    margin-top: 1rem;
    transition: transform 0.2s;

    &:hover { transform: scale(1.02); }
    &:active { transform: scale(0.98); }
  }
`;

// --- COMPONENTE ---
export default function ContactPage() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
            )
            .then(
                () => alert("Messaggio inviato con successo! 🚀"),
                (err) => alert("Errore: " + err.text)
            );
    };

    return (
        <ContactWrapper>
            <BentoContainer>

                {/* FORM PRINCIPALE */}
                <FormCard
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2rem', letterSpacing: '-1.5px' }}>
                        Parliamo del tuo progetto
                    </h2>
                    <StyledForm ref={form} onSubmit={sendEmail}>
                        <label>Nome</label>
                        <input type="text" name="user_name" placeholder="Il tuo nome" required />

                        <label>Email</label>
                        <input type="email" name="user_email" placeholder="latua@email.com" required />

                        <label>Messaggio</label>
                        <textarea name="message" rows={5} placeholder="Cosa hai in mente?" required />

                        <input type="submit" value="Invia Messaggio" />
                    </StyledForm>
                </FormCard>

                {/* INFO LATERALI */}
                <SidePanel>
                    <InfoWidget whileHover={{ scale: 1.02 }}>
                        <span>📍</span>
                        <div>
                            <h4>POSIZIONE</h4>
                            <p>Catania, Italia</p>
                        </div>
                    </InfoWidget>

                    <InfoWidget whileHover={{ scale: 1.02 }}>
                        <span>📬</span>
                        <div>
                            <h4>EMAIL</h4>
                            <p>gabriele@esempio.it</p>
                        </div>
                    </InfoWidget>

                    <InfoWidget
                        style={{ background: 'var(--accent)', color: 'white', border: 'none' }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <span>✨</span>
                        <div>
                            <h4 style={{ color: 'white', opacity: 0.8 }}>SOCIAL</h4>
                            <p>LinkedIn / GitHub</p>
                        </div>
                    </InfoWidget>

                    <div style={{ padding: '1rem', textAlign: 'center', opacity: 0.5, fontSize: '0.8rem' }}>
                        Riceverai una risposta entro 24 ore.
                    </div>
                </SidePanel>

            </BentoContainer>
        </ContactWrapper>
    );
}