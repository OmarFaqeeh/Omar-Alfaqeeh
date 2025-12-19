import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import TechStack from '@/components/TechStack';
import YouTube from '@/components/YouTube';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Box from '@mui/material/Box';

export default function Home() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', color: 'text.primary' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <TechStack />
        <YouTube />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </Box>
  );
}
