import React, { useEffect, useState } from "react";

const HospitalPreloader = ({ children }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showIcons, setShowIcons] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 1;

        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          setShowIcons(true);
          document.body.style.overflow = "auto";

          setTimeout(() => setFadeOut(true), 2500);
          setTimeout(() => {
            setShowIcons(false);
            setFadeOut(false);
          }, 3500);
        }, 500);

        return 100;
      });
    }, 30);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "auto";
    };
  }, []);

  if (loading) {
    return (
      <div style={styles.loaderWrapper}>
        <div style={styles.brand}>SMILE BUILDER</div>

        <div style={styles.barWrapper}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>

        <div style={styles.percentage}>{progress}%</div>
        <p style={styles.text}>Building with Trust & Quality</p>
      </div>
    );
  }

  return (
    <>
      {showIcons &&
        [...Array(30)].map((_, i) => {
          const icons = ["🏗️", "🛠️", "🧱", "👷"];
          return (
            <div
              key={i}
              style={{
                ...styles.icon,
                left: `${Math.random() * 100}%`,
                fontSize: `${18 + Math.random() * 22}px`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: fadeOut ? 0 : 0.9,
                transition: "opacity 1s ease",
              }}
            >
              {icons[Math.floor(Math.random() * icons.length)]}
            </div>
          );
        })}

      {children}
    </>
  );
};

const styles = {
  loaderWrapper: {
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #0f2027, #203a43)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  brand: {
    fontSize: "32px",
    fontWeight: "700",
    letterSpacing: "2px",
    color: "#00A751",
    marginBottom: "30px",
  },
  barWrapper: {
    width: "55%",
    height: "16px",
    background: "#2f2f2f",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "15px",
  },
  progressBar: {
    height: "100%",
    background: "#00A751",
    transition: "width 0.3s ease",
  },
  percentage: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#00A751",
  },
  text: {
    marginTop: "8px",
    fontSize: "15px",
    color: "#ccc",
    letterSpacing: "1px",
  },
  icon: {
    position: "fixed",
    top: "-50px",
    animation: "fall 3.5s linear forwards",
    zIndex: 9998,
  },
};

// Falling animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(
  `@keyframes fall {
    0% { transform: translateY(0); }
    100% { transform: translateY(110vh); }
  }`,
  styleSheet.cssRules.length
);

export default HospitalPreloader;
