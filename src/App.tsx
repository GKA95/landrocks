import { RouterProvider, useRouter } from './context/RouterContext';
import { WhatsAppProvider } from './context/WhatsAppContext';
import { FloatingControls } from './components/FloatingControls';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { CivilEngineeringPage } from './pages/CivilEngineeringPage';
import { ContactPage } from './pages/ContactPage';
import { DiasporaPage } from './pages/DiasporaPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { OurApproachPage } from './pages/OurApproachPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ProjectPlanningPage } from './pages/ProjectPlanningPage';
import { ProjectsGalleryPage } from './pages/ProjectsGalleryPage';
import { QuotationPage } from './pages/QuotationPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServicesPage } from './pages/ServicesPage';

function PageView() {
  const { currentRoute } = useRouter();

  switch (currentRoute) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/civil-engineering':
      return <CivilEngineeringPage />;
    case '/projects':
      return <ProjectsGalleryPage />;
    case '/approach':
      return <OurApproachPage />;
    case '/project-planning':
      return <ProjectPlanningPage />;
    case '/diaspora':
      return <DiasporaPage />;
    case '/resources':
      return <ResourcesPage />;
    case '/faq':
      return <FaqPage />;
    case '/quote':
      return <QuotationPage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy':
      return <PrivacyPolicyPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <WhatsAppProvider>
        <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#212825]">
          <Navbar />
          <main className="flex-1">
            <PageView />
          </main>
          <Footer />
          <FloatingControls />
        </div>
      </WhatsAppProvider>
    </RouterProvider>
  );
}
