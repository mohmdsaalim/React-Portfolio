import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import IntroQuote from "./Pages/IntroQuote";
import Projects from "./Pages/Projects";
import AboutCinematic from "./Pages/AboutCinematic";
import ClampHero from "./Pages/ClampHero";
import ImageOverlay from "./Pages/AboutOVerlay";
import About from "./Pages/About";

function App() {
  return (
    <div className="App">
      <Navbar />

      {/* SECTIONS */}
      <section id="home">
        <Home />
      </section>

      <section id="intro">
        <IntroQuote />
      </section>

      <section id="about">
        <ClampHero/>
      </section>
       <section id="overlay">
     <AboutCinematic/>
      </section>

      <section id="projects">
        <Projects />
      </section>
    </div>
  );
}

export default App;