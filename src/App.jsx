import React from "react";

function App() {
  return (
    <div style={styles.container}>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.name}>Kelvin Charlie</h1>

        <p style={styles.subtitle}>
          Web Developer | Computer Science Graduate | Founder of BlueBite Tech Innovations
        </p>

        <p style={styles.description}>
          I design and build modern, professional websites for schools, businesses, lodges,
          and organizations to help them grow and stand out online.
        </p>

        <div style={styles.heroButtons}>
          <a href="#contact" style={styles.button}>
            Hire Me
          </a>

          <a
            href="https://wa.me/265881999887"
            target="_blank"
            rel="noreferrer"
            style={styles.whatsAppHeroButton}
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section style={styles.section}>
        <h2>About Me</h2>

        <p style={styles.text}>
          I am a passionate and dedicated developer based in Lilongwe, Malawi.
          I focus on creating clean, user-friendly, and professional websites
          that help organizations improve their online presence.
        </p>

        <p style={styles.text}>
          My company, <strong>BlueBite Tech Innovations</strong>, is a growing tech startup.
          While we are still in our early stages, we are committed to delivering
          high-quality, reliable, and modern digital solutions to every client.
        </p>
      </section>

      {/* SERVICES */}
      <section style={styles.sectionDark}>
        <h2>My Services</h2>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>Business Websites</h3>
            <p>Professional websites to help businesses grow and attract customers.</p>
          </div>

          <div style={styles.card}>
            <h3>School Websites</h3>
            <p>Modern school websites with admissions, announcements, and information.</p>
          </div>

          <div style={styles.card}>
            <h3>Lodge Websites</h3>
            <p>Attractive websites to increase bookings and visibility.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section style={styles.section}>
        <h2>My Projects</h2>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>School Website Demo</h3>
            <p>A professional school website built using React.</p>

            <a
              href="https://zomba-school-demo.netlify.app"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              View Project
            </a>
          </div>

          <div style={styles.card}>
            <h3>Food Pa Easy App</h3>
            <p>A food ordering mobile app prototype designed for convenience.</p>

            <a
              href="/food-app.html"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              View Project
            </a>
          </div>

          <div style={styles.card}>
            <h3>TrafficGuardian</h3>
            <p>A road safety reporting and communication system concept.</p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={styles.sectionDark}>
        <h2>Pricing</h2>

        <div style={styles.pricingWrap}>
          <div style={styles.pricingCard}>
            <h3 style={styles.pricingTitle}>Professional Website Package</h3>
            <p style={styles.price}>MWK 200,000</p>

            <p style={styles.pricingText}>
              Ideal for schools, lodges, clinics, businesses, churches, and organizations
              that need a professional online presence.
            </p>

            <ul style={styles.pricingList}>
              <li>✔ Modern responsive design</li>
              <li>✔ Mobile-friendly layout</li>
              <li>✔ Contact section</li>
              <li>✔ Project or service showcase</li>
              <li>✔ Deployment guidance</li>
              <li>✔ Professional support during setup</li>
            </ul>

            <a
              href="https://wa.me/265881999887"
              target="_blank"
              rel="noreferrer"
              style={styles.pricingButton}
            >
              Request This Package
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section style={styles.section}>
        <h2>Why Choose Me?</h2>

        <p style={styles.text}>
          ✔ Professional and modern designs
          <br />
          ✔ Fast delivery and clear communication
          <br />
          ✔ Affordable pricing
          <br />
          ✔ Focused on helping your business grow
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" style={styles.sectionDark}>
        <h2>Contact Me</h2>

        <p style={styles.text}>📞 0881 999 887 / 0999 838 338</p>
        <p style={styles.text}>📧 kelvinchosadziwa@gmail.com</p>

        <a
          href="https://github.com/charliesmith265"
          target="_blank"
          rel="noreferrer"
          style={styles.link}
        >
          View My GitHub
        </a>

        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          📍 Lilongwe, Malawi
        </p>
      </section>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/265881999887"
        target="_blank"
        rel="noreferrer"
        style={styles.floatingWhatsApp}
      >
        WhatsApp Me
      </a>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 Kelvin Charlie | BlueBite Tech Innovations
      </footer>
    </div>
  );
}

export default App;

/* STYLES */
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
  },

  hero: {
    textAlign: "center",
    padding: "70px 20px",
    background: "linear-gradient(to right, #1e3a8a, #2563eb)",
  },

  name: {
    fontSize: "40px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    marginBottom: "10px",
  },

  description: {
    maxWidth: "650px",
    margin: "0 auto 20px",
    fontSize: "16px",
    lineHeight: "1.6",
  },

  heroButtons: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "20px",
  },

  button: {
    background: "white",
    color: "#1e3a8a",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  whatsAppHeroButton: {
    background: "#16a34a",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  section: {
    padding: "50px 20px",
    textAlign: "center",
  },

  sectionDark: {
    padding: "50px 20px",
    textAlign: "center",
    background: "#1e293b",
  },

  text: {
    maxWidth: "700px",
    margin: "15px auto",
    color: "#cbd5e1",
    lineHeight: "1.7",
    fontSize: "16px",
  },

  cards: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
  },

  card: {
    background: "#334155",
    padding: "20px",
    borderRadius: "12px",
    width: "260px",
    boxSizing: "border-box",
  },

  link: {
    color: "#60a5fa",
    textDecoration: "none",
    fontWeight: "bold",
    display: "block",
    marginTop: "10px",
  },

  pricingWrap: {
    display: "flex",
    justifyContent: "center",
    marginTop: "30px",
  },

  pricingCard: {
    background: "#334155",
    padding: "30px 24px",
    borderRadius: "14px",
    maxWidth: "420px",
    width: "100%",
    boxSizing: "border-box",
  },

  pricingTitle: {
    fontSize: "24px",
    marginBottom: "10px",
  },

  price: {
    fontSize: "34px",
    fontWeight: "bold",
    color: "#60a5fa",
    marginBottom: "16px",
  },

  pricingText: {
    color: "#cbd5e1",
    lineHeight: "1.7",
    marginBottom: "18px",
  },

  pricingList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 24px 0",
    color: "#e2e8f0",
    lineHeight: "2",
    textAlign: "left",
  },

  pricingButton: {
    display: "inline-block",
    background: "#16a34a",
    color: "white",
    textDecoration: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    fontWeight: "bold",
  },

  floatingWhatsApp: {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    background: "#16a34a",
    color: "white",
    textDecoration: "none",
    padding: "14px 18px",
    borderRadius: "999px",
    fontWeight: "bold",
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    zIndex: 1000,
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    color: "#94a3b8",
  },
};