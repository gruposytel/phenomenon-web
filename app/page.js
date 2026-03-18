'use client';
import '../components/BuilderRegistry';
import NavBar from '../components/NavBar';
import Header from '../components/Header';
import Hero from '../components/Hero';
import BestCases from '../components/BestCases';
import ProblemsWeSolve from '../components/ProblemsWeSolve';
import ServicesDark from '../components/ServicesDark';
import CasesSection from '../components/CasesSection';
import Industries from '../components/Industries';
import OurTeam from '../components/OurTeam';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Awards from '../components/Awards';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <NavBar />
      <Header />
      <Hero />
      <BestCases />
      <ProblemsWeSolve />
      <ServicesDark />
      <CasesSection />
      <Industries />
      <OurTeam />
      <WhyChooseUs />
      <Testimonials />
      <Awards />
      <ContactForm />
      <Footer />
    </>
  );
}
