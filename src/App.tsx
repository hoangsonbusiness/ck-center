import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Courses } from "./components/Courses";
import { Pricing } from "./components/Pricing";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-sky-50 selection:bg-blue-600/30">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex flex-col">
        <Hero />
        <Features />
        <Courses />
        <Pricing />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
