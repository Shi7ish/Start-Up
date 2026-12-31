import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import Solutions from './components/Solutions';
import Process from './components/Process';
import Projects from './components/Projects';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Calculator />
        <Solutions />
        <Process />
        <Projects />
      </main>
      <Footer />
      <MobileBar />
    </MotionConfig>
  );
}
