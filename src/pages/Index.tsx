import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Featured } from "@/components/site/Featured";
import { Categories } from "@/components/site/Categories";
import { About } from "@/components/site/About";
import { Trending } from "@/components/site/Trending";
import { Testimonials } from "@/components/site/Testimonials";
import { Newsletter } from "@/components/site/Newsletter";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/site/CartDrawer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Featured />
        <Categories />
        <About />
        <Trending />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
};

export default Index;
