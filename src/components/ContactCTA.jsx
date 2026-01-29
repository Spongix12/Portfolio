export default function ContactCTA() {
    return (
        <ContactSection id="contact">
            <ContactGrid>

                {/* CARD PRINCIPALE */}
                <BigCTA
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Hai un'idea in mente?</h2>
                    <p>Trasformiamola in una realtà digitale. Sono disponibile per nuovi progetti e collaborazioni creative.</p>
                    <ContactButton
                        href="mailto:tuamail@esempio.it"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Inizia una conversazione
                    </ContactButton>

                    {/* Elemento decorativo astratto */}
                    <div style={{
                        position: 'absolute', right: '-50px', bottom: '-50px',
                        width: '250px', height: '250px', background: 'rgba(255,255,255,0.1)',
                        borderRadius: '50%', filter: 'blur(40px)'
                    }} />
                </BigCTA>

                {/* WIDGET CALENDARIO */}
                <SmallWidget whileHover={{ y: -5 }}>
                    <span style={{ fontSize: '2rem' }}>📅</span>
                    <h4>Book a call</h4>
                    <span>Calendly</span>
                </SmallWidget>

                {/* WIDGET EMAIL RAPIDA */}
                <SmallWidget whileHover={{ y: -5 }}>
                    <span style={{ fontSize: '2rem' }}>✉️</span>
                    <h4>Email</h4>
                    <span>Scrivimi ora</span>
                </SmallWidget>

                {/* WIDGET LINKEDIN */}
                <SmallWidget
                    whileHover={{ y: -5 }}
                    style={{ gridColumn: 'span 1' }}
                    onClick={() => window.open('https://linkedin.com', '_blank')}
                >
                    <span style={{ fontSize: '2rem' }}>🔗</span>
                    <h4>LinkedIn</h4>
                    <span>Connettiamoci</span>
                </SmallWidget>

            </ContactGrid>
        </ContactSection>
    );
}
