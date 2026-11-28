import React from "react";
import Header from "../components/Header";
import Error from "../components/Error";
import { Footer } from "../components/Footer";

export const NotFound: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Error />
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
