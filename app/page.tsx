import Navbar from "../src/components/Navbar";
import About from "../src/components/About";
import Skills from "../src/components/Skills"; // Import the new component
import Projects from "../src/components/Projects";
import Contact from "../src/components/Contact";
import Footer from "../src/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <About />
      <Skills /> {/* Add it right here! */}
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}