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
