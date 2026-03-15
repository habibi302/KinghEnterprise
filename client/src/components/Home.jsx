import React from "react";
import Carticon from "./Carticon";
import Carousel from "./Carousel";
import Footer from "./Footer";
import Header from "./Header";
import Hometexts from "./Hometexts";

function Home() {
  return (
    <div className="App">
      <Header />
      <Carousel />
      <Hometexts />
      <Footer />
      <div className="copyright-text-style2">
        <p>2021 NAJGRAPHICS LLC. COPYRIGHT ALL RIGHTS RESERVED. THEME: SHOP ELITE BY THEMESAGA</p>
      </div>
      <Carticon />
    </div>
  );
}

export default Home;

