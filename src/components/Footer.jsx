import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer
      className={`${styles.footer} bg-gradient-to-r from-blue-600 to-blue-500`}
      style={{
        width: "100%",
        marginTop: "50px",
        padding: "25px 0",
        boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <div
        className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >

        <div style={{ textAlign: "center" }}>
          <h2
            className={styles.title}
            style={{
              color: "#fff",
              fontSize: "30px",
              fontWeight: "bold",
              marginBottom: "5px",
              letterSpacing: "1px",
            }}
          >
            CountApp
          </h2>

          <p
            className={styles.text}
            style={{
              color: "#dbeafe",
              fontSize: "14px",
            }}
          >
            A simple counter app built with React
          </p>
        </div>


        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "25px",
            margin: 0,
            padding: 0,
            color: "#fff",
            fontSize: "17px",
            fontWeight: "500",
          }}
        >
          <li style={{ cursor: "pointer" }}>Home</li>
          <li style={{ cursor: "pointer" }}>About</li>
          <li style={{ cursor: "pointer" }}>Features</li>
          <li style={{ cursor: "pointer" }}>Contact</li>
        </ul>
      </div>

  
      <div
        style={{
          textAlign: "center",
          marginTop: "20px",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          paddingTop: "15px",
          color: "#e0f2fe",
          fontSize: "14px",
        }}
      >
        © 2026 CountApp. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;