import { useState } from "react";
import heroImg from "@/assets/hero.jpg";
import ShopGrid from "@/components/ShopGrid";
import FromTheHouse from "@/components/FromTheHouse";

const Index = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky logo */}
      <header className="fixed top-0 left-0 z-50 p-6 md:p-8">
        <a href="#" className="font-serif text-lg md:text-xl tracking-wide text-foreground">
          By Aana
        </a>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen flex items-end md:items-center">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="An abundant dinner table at golden hour with a city skyline in the distance"
            className="w-full h-full object-cover"
            width={1920}
            height={1280}
          />
          <div className="absolute inset-0 bg-foreground/30" />
        </div>
        <div className="relative z-10 px-6 md:px-16 lg:px-24 pb-16 md:pb-0 max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-cream leading-tight mb-6 fade-in">
            Everyday is worth setting
          </h1>
          <p className="text-warm-cream/80 font-sans text-sm md:text-base font-light leading-relaxed max-w-lg mb-10 fade-in" style={{ animationDelay: "0.2s" }}>
            Vintage homewares, curated food and wine, fresh seasonal flowers. Welcome to Thayer House, By Aana.
          </p>
          <a
            href="#join"
            className="inline-block font-sans text-xs tracking-widest uppercase text-warm-cream border border-warm-cream/40 px-8 py-3 hover:bg-warm-cream/10 transition-colors duration-300 fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            Shop the collection
          </a>
        </div>
      </section>

      {/* Shop */}
      <ShopGrid />

      {/* Editorial */}
      <FromTheHouse />

      {/* Email signup */}
      <section id="join" className="px-6 md:px-16 lg:px-24 py-24 md:py-36 bg-secondary">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
            Stay in the loop.
          </h2>
          <p className="font-sans text-sm text-muted-foreground mb-10">
            New arrivals, sourcing notes, and thoughts on gathering well. No noise.
          </p>
          {submitted ? (
            <p className="font-sans text-sm text-sage">Thank you. We'll be in touch.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 bg-transparent border-b border-foreground/20 px-1 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors"
              />
              <button
                type="submit"
                className="font-sans text-xs tracking-widest uppercase border border-foreground/20 px-8 py-3 text-foreground hover:bg-foreground hover:text-primary-foreground transition-colors duration-300"
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-16 lg:px-24 py-12 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-lg tracking-wide">By Aana</div>
          <div className="flex items-center gap-8 font-sans text-xs text-muted-foreground tracking-wide">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="mailto:itsbyaana@gmail.com" className="hover:text-foreground transition-colors">
              itsbyaana@gmail.com
            </a>
          </div>
          <div className="font-sans text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} byaana.co
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
