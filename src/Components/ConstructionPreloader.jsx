import React, { useEffect, useState } from "react";

const ConstructionPreloader = ({ children }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            document.body.style.overflow = "auto";
          }, 800);
          return 100;
        }
        return prev + 1;
      });
    }, 35);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "auto";
    };
  }, []);

  if (loading) {
    return (
      <div style={styles.wrapper}>
        {/* Brand */}
        <h1 style={styles.brand}>SMILE BUILDER</h1>
        <p style={styles.sub}>Constructing the Future</p>

        {/* Crane */}
        <div style={styles.crane}>
          <div style={styles.craneArm}></div>
          <div style={styles.craneHook}></div>
        </div>

        {/* Building */}
        <div style={styles.building}>
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.floor,
                opacity: progress > i * 20 ? 1 : 0.2,
              }}
            />
          ))}
        </div>

        {/* Progress */}
        <div style={styles.progressBox}>
          <div style={{ ...styles.progress, width: `${progress}%` }} />
        </div>

        <span style={styles.percent}>{progress}%</span>
      </div>
    );
  }

  return <>{children}</>;
};

const styles = {
  wrapper: {
    position: "fixed",
    inset: 0,
    background: "radial-gradient(circle, #0f2b36, #06141a)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    color: "#fff",
  },

  brand: {
    fontSize: "36px",
    letterSpacing: "3px",
    fontWeight: "800",
    color: "#f9c74f",
  },

  sub: {
    fontSize: "14px",
    color: "#b5b5b5",
    marginBottom: "35px",
    letterSpacing: "2px",
  },

  crane: {
    position: "relative",
    width: "220px",
    height: "12px",
    background: "#f9c74f",
    marginBottom: "25px",
  },

  craneArm: {
    position: "absolute",
    left: "0",
    top: "-80px",
    width: "10px",
    height: "80px",
    background: "#f9c74f",
  },

  craneHook: {
    position: "absolute",
    left: "210px",
    top: "0",
    width: "2px",
    height: "60px",
    background: "#fff",
    animation: "hookMove 1.5s infinite alternate",
  },

  building: {
    width: "120px",
    marginBottom: "25px",
  },

  floor: {
    height: "16px",
    marginBottom: "6px",
    background: "linear-gradient(90deg, #6c757d, #adb5bd)",
    borderRadius: "2px",
    transition: "opacity 0.4s ease",
  },

  progressBox: {
    width: "240px",
    height: "10px",
    background: "#1e1e1e",
    borderRadius: "6px",
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    background: "linear-gradient(90deg, #f9c74f, #f9844a)",
    transition: "width 0.3s linear",
  },

  percent: {
    marginTop: "12px",
    fontSize: "15px",
    letterSpacing: "1px",
    color: "#f9c74f",
  },
};

/* Crane Hook Animation */
const sheet = document.styleSheets[0];
sheet.insertRule(`
@keyframes hookMove {
  0% { transform: translateY(0); }
  100% { transform: translateY(12px); }
}
`, sheet.cssRules.length);

export default ConstructionPreloader;
