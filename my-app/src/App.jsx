import React from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Content from "./components/Content.jsx";
import './styles.scss';

const App = () => {
  return (
    <div>
      <Navbar />
      <Content />
      <Footer />
    </div>
  );
};

export default App;