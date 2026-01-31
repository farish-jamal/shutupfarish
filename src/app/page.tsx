import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Journey from '@/components/Journey';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <Experience />
      <Projects />
      <About />
      <Journey />
      <Footer />
    </main>
  );
}
