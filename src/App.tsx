import { useEffect } from "react";
import { About } from "./components/About";
import { Activities } from "./components/Activities";
import { BackToTop } from "./components/BackToTop";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Join } from "./components/Join";
import { MassTimes } from "./components/MassTimes";
import { Mission } from "./components/Mission";

export default function App() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Mission />
        <Activities />
        <Gallery />
        <MassTimes />
        <Join />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
