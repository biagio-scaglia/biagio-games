import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Erbalta from "./components/Erbalta.jsx";
import ComingSoon from "./components/ComingSoon.jsx";
import Devlog from "./components/Devlog.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Intro from "./components/Intro.jsx";
import Witch from "./components/Witch.jsx";
import { useLang } from "./i18n.jsx";
import { asset } from "./site.js";

export default function App() {
  const { t } = useLang();
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Erbalta />
        <ComingSoon />
        <Devlog />
        <About />
        <Contact />
      </main>
      <footer className="foot">
        <img src={asset("logo.png")} alt="" width="32" height="32" />
        <span>Biagio Scaglia · Bari</span>
        <span>{t.footer}</span>
      </footer>
      <Witch />
    </>
  );
}
