import { I18nProvider } from "./i18n";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Problem } from "./sections/Problem";
import { Solution } from "./sections/Solution";
import { Features } from "./sections/Features";
import { Pricing } from "./sections/Pricing";
import { Proof } from "./sections/Proof";
import { HowItWorks } from "./sections/HowItWorks";
import { FAQ } from "./sections/FAQ";
import { DemoForm } from "./sections/DemoForm";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <I18nProvider>
      <div className="relative min-h-screen grain">
        <Nav />
        <main>
          <Hero />
          <Problem />
          <Solution />
          <Features />
          <Pricing />
          <Proof />
          <HowItWorks />
          <FAQ />
          <DemoForm />
        </main>
        <Footer />
      </div>
    </I18nProvider>
  );
}
