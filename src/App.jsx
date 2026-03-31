import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";

import About from "./components/About";
import Bikes from "./components/Bikes";
import Contacts from "./components/Contacs";
const App = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      <About />
      <Bikes />
      <Contacts />
    </div>
  );
};

export default App;
