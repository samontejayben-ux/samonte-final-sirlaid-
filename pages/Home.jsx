import React from "react";

const Home = () => {
  const styles = {
    container: {
      fontFamily: "Poppins, sans-serif",
      backgroundColor: "#000000", // black background
      color: "#ffffff", // white text for contrast
    },
    header: {
      background: "linear-gradient(90deg, #111111, #333333)", // dark gradient
      color: "white",
      padding: "1rem 3rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #444",
    },
    logo: {
      fontSize: "1.6rem",
      fontWeight: "700",
      letterSpacing: "1px",
    },
    nav: {
      display: "flex",
      gap: "1rem",
    },
    navLink: {
      color: "white",
      textDecoration: "none",
      fontWeight: "500",
      cursor: "pointer",
    },
    hero: {
      backgroundImage:
        "url('https://images.unsplash.com/photo-1600740412499-9f1c35b0d1f3?auto=format&fit=crop&w=1600&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "white",
      height: "80vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "2rem",
      textShadow: "2px 2px 6px rgba(0,0,0,0.8)",
    },
    heroTitle: {
      fontSize: "3rem",
    },
    heroText: {
      margin: "1rem 0",
      fontSize: "1.2rem",
      maxWidth: "600px",
    },
    button: {
      background: "#222222",
      color: "#00b4d8",
      padding: "0.8rem 1.5rem",
      border: "1px solid #00b4d8",
      borderRadius: "30px",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "0.3s",
    },
    features: {
      display: "flex",
      justifyContent: "space-around",
      flexWrap: "wrap",
      padding: "3rem 1rem",
      background: "#111111",
    },
    feature: {
      background: "#1c1c1c",
      borderRadius: "10px",
      width: "300px",
      textAlign: "center",
      padding: "2rem 1rem",
      margin: "1rem",
      boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
      transition: "transform 0.3s",
      color: "#e0e0e0",
    },
    featureImg: {
      width: "100px",
      marginBottom: "1rem",
      filter: "invert(1)", // makes icons visible on dark background
    },
    footer: {
      background: "#111111",
      color: "#888",
      textAlign: "center",
      padding: "1.5rem",
      fontSize: "0.9rem",
      borderTop: "1px solid #333",
    },
  };

  const handleClick = () => {
    alert(
      "🐠 Welcome to Fish Mart Vendor! Start shopping fresh seafood today!"
    );
  };

  return (
    <div style={styles.container}>
      {/* ===== Header ===== */}
      <header style={styles.header}>
        <div style={styles.logo}>🐟 Fish Mart Vendor</div>
        <nav style={styles.nav}>
          <a style={styles.navLink} href="#">
            Home
          </a>
          <a style={styles.navLink} href="#">
            Products
          </a>
          <a style={styles.navLink} href="#">
            About
          </a>
          <a style={styles.navLink} href="#">
            Contact
          </a>
        </nav>
      </header>

      {/* ===== Hero Section ===== */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Fresh From the Ocean, Delivered to You</h1>
        <p style={styles.heroText}></p>
        <button
          style={styles.button}
          onMouseOver={(e) => (e.target.style.background = "#00b4d8")}
          onMouseOut={(e) => (e.target.style.background = "#222222")}
          onClick={handleClick}
        >
          Shop Now
        </button>
      </section>

      {/* ===== Features ===== */}
      <section style={styles.features}>
        <div style={styles.feature}>
          <img
            style={styles.featureImg}
            src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
            alt="Fresh Fish"
          />
          <h3>100% Fresh</h3>
          <p>
            Our seafood is caught daily to guarantee the best taste and
            nutrition.
          </p>
        </div>

        <div style={styles.feature}>
          <img
            style={styles.featureImg}
            src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
            alt="Fast Delivery"
          />
          <h3>Fast Delivery</h3>
          <p>
            We deliver across the city within hours — freshness you can trust.
          </p>
        </div>

        <div style={styles.feature}>
          <img
            style={styles.featureImg}
            src="https://cdn-icons-png.flaticon.com/512/2907/2907265.png"
            alt="Quality"
          />
          <h3>Trusted Quality</h3>
          <p>
            Partnered with local fishermen for sustainable and ethical sourcing.
          </p>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer style={styles.footer}>
        &copy; 2025 Fish Mart Vendo| Freshness You Can Taste
      </footer>
    </div>
  );
};

export default Home;
