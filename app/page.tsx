import Preloader from '@/components/Preloader';
import Chrome from '@/components/Chrome';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Ribbon from '@/components/Ribbon';
import Manifesto from '@/components/Manifesto';
import ProjectsPinned from '@/components/ProjectsPinned';
import PortfolioIndex from '@/components/PortfolioIndex';
import Footprint from '@/components/Footprint';
import ProcessFaq from '@/components/ProcessFaq';
import Testimonials from '@/components/Testimonials';
import WhatSetsApart from '@/components/WhatSetsApart';
import LifestyleAmenities from '@/components/LifestyleAmenities';
import PaymentPlans from '@/components/PaymentPlans';
import CompletedProjects from '@/components/CompletedProjects';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import FloatingActions from '@/components/FloatingActions';
import EnquiryPopup from '@/components/EnquiryPopup';
import EmiCalculator from '@/components/EmiCalculator';
import ProjectModalProvider from '@/components/ProjectModal';

export default function Page() {
  return (
    <ProjectModalProvider>
    <main>
      <Preloader />
      <Chrome />
      <Header />
      <Hero />
      <Ribbon />
      <Manifesto />
      <Testimonials />
      <ProjectsPinned />
      <WhatSetsApart />
      <LifestyleAmenities />
      <PaymentPlans />
      <Footprint />
      <EmiCalculator />
      <CompletedProjects />
      <PortfolioIndex />
      <Gallery />
      <ProcessFaq />
      <Contact />
      <FloatingActions />
      <EnquiryPopup />
    </main>
    </ProjectModalProvider>
  );
}
