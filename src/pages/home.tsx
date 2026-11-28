import React from "react";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

export const Home: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          color: "#666",
          padding: "60px 20px",
          fontWeight: 500,
        }}
      >
        implement later
      </main>
      <Footer />
    </div>
  );
};

export default Home;
