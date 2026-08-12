import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import LetsTalk from "../components/LetsTalk";
import Navbar from "../components/Navbar";
import ParticleBckd from "../components/ParticleBckd";
import Skills from "../components/Skills";
import Work from "../components/Work";

const Home = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <ParticleBckd />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <About/>
        <Contact/>
        <LetsTalk/>
        <Skills/>
        {/* <section className="flex min-h-screen items-center justify-center">
          <p className="text-white">Work section coming...</p>
        </section> */}
        <Work/>
      </div>
    </main>
  );
};

export default Home;
