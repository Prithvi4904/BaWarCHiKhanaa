import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0d0d0d, #1a1a1a)",
        color: "#eaeaea",
        padding: "50px 25px 20px",
        fontFamily: "'Poppins', sans-serif",
        boxShadow: "0 -10px 40px rgba(0, 0, 0, 0.6)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: "2px",
          background:
            "linear-gradient(90deg, transparent, #ff6b35, #ffb347, transparent)",
          borderRadius: "2px",
          opacity: 0.8,
        }}
      ></div>

      <div
        className="container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "35px",
        }}
      >
        {/* Top Footer Section */}
        <div
          className="banner"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            paddingBottom: "25px",
          }}
        >
          <div
            className="left"
            style={{
              fontSize: "30px",
              fontWeight: "700",
              letterSpacing: "2px",
              color: "#ff7a3d",
              textShadow: "0 0 12px rgba(255, 122, 61, 0.6)",
              transition: "transform 0.3s ease, text-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.textShadow =
                "0 0 20px rgba(255, 122, 61, 0.8)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.textShadow =
                "0 0 12px rgba(255, 122, 61, 0.6)";
            }}
          >
            FOOD FOR HUNGER
          </div>

          <div
            className="right"
            style={{
              textAlign: "right",
              lineHeight: "1.8",
              fontSize: "16px",
              color: "#ccc",
              minWidth: "250px",
            }}
          >
            <p style={{ margin: 0, fontWeight: "500" }}>
              Kaalighat BAaWAARCHI_Khaana, Jamshedpur
            </p>
            <p style={{ margin: 0 }}>Open: 05:00 PM - 12:00 AM</p>
          </div>
        </div>

        {/* Bottom Footer Section */}
        <div
          className="banner"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            paddingTop: "10px",
          }}
        >
          <div
            className="left"
            style={{
              fontSize: "14px",
              color: "#aaa",
              maxWidth: "650px",
              lineHeight: "1.6",
            }}
          >
            <p style={{ margin: 0 }}>
              ALL THE INFORMATION PROVIDED is prohibited to be misused under any
              circumstances.
            </p>
          </div>
          <div
            className="right"
            style={{
              fontSize: "14px",
              color: "#888",
              fontWeight: "500",
              textAlign: "right",
              transition: "color 0.3s ease",
            }}
          >
            <p
              style={{ margin: 0 }}
              onMouseEnter={(e) => (e.target.style.color = "#ff6b35")}
              onMouseLeave={(e) => (e.target.style.color = "#888")}
            >
              © All Rights Reserved By Us
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Gradient Glow at Bottom */}
      <div
        style={{
          marginTop: "40px",
          height: "4px",
          background:
            "linear-gradient(90deg, transparent, #ff6b35, #ffb347, transparent)",
          opacity: 0.7,
          borderRadius: "2px",
        }}
      ></div>
    </footer>
  );
};

export default Footer;
