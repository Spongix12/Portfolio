import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import styled from "styled-components";

const ContactWrapper = styled.div`
  padding: 8rem 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const FormCard = styled.div`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  padding: clamp(2rem, 5vw, 4rem);
  border-radius: 40px;
`;

const Input = styled.input`
  width: 100%; padding: 1rem; margin: 10px 0 20px;
  background: var(--bg); border: 1px solid var(--card-border);
  border-radius: 15px; color: var(--text-main); font-family: inherit;
  box-sizing: border-box;
`;

const Submit = styled.input`
  background: var(--accent); color: white; border: none;
  padding: 1.2rem 2rem; border-radius: 15px; font-weight: 800;
  cursor: pointer; width: 100%; transition: transform 0.2s;
  &:active { transform: scale(0.98); }
`;

export default function ContactPage() {
  const form = useRef();
  const sendEmail = e => {
    e.preventDefault();
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
    ).then(() => alert("Inviato! 🎉"), err => alert("Errore: " + err.text));
  };

  return (
    <ContactWrapper>
      <FormCard>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2rem' }}>Scrivimi</h2>
        <form ref={form} onSubmit={sendEmail}>
          <label>Nome</label>
          <Input type="text" name="user_name" required />
          <label>Email</label>
          <Input type="email" name="user_email" required />
          <label>Messaggio</label>
          <textarea name="message" rows={5} style={{ width: '100%', padding: '1rem', background: 'var(--bg)', border: '1px solid var(--card-border)', borderRadius: 15, color: 'var(--text-main)', marginBottom: 20, boxSizing: 'border-box' }} required />
          <Submit type="submit" value="Invia Messaggio" />
        </form>
      </FormCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: 30, border: '1px solid var(--card-border)' }}>
          <h4 style={{ margin: 0, opacity: 0.5 }}>EMAIL</h4>
          <p style={{ fontWeight: 700 }}>gabriele@esempio.it</p>
        </div>
        <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: 30, border: '1px solid var(--card-border)' }}>
          <h4 style={{ margin: 0, opacity: 0.5 }}>SOCIAL</h4>
          <p style={{ fontWeight: 700 }}>LinkedIn / GitHub</p>
        </div>
      </div>
    </ContactWrapper>
  );
}