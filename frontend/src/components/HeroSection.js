import { useState, useEffect } from "react";
import { images } from "../data/mock";
import { ChevronDown } from "lucide-react";

export const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with subtle zoom */}
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Delicious food spread"
          className={`w-full h-full object-cover transition-transform duration-[2s] ease-out ${
            loaded ? "scale-100" : "scale-110"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0E08]/80 via-[#1A0E08]/60 to-[#1A0E08]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0E08]/70 to-transparent" />
      </div>

      {/* Floating Decorative Orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl orb-drift" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-red-500/10 rounded-full blur-3xl orb-drift-delay" />
      <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-amber-400/5 rounded-full blur-2xl animate-float-slow" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className={`hero-reveal hero-reveal-delay-1 inline-flex items-center gap-2 bg-amber-500/15 backdrop-blur-sm border border-amber-400/20 rounded-full px-5 py-2 mb-8`}>
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          <span className="text-amber-200 text-sm font-medium tracking-wide">
            Pizza, Burger, Sub & More
          </span>
        </div>

        {/* Heading */}
        <h1 className="hero-reveal hero-reveal-delay-2 font-brand text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] mb-6">
          Beginning
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
            of Joy
          </span>
        </h1>

        {/* Subtext */}
        <p className="hero-reveal hero-reveal-delay-3 text-lg sm:text-xl text-amber-100/70 max-w-xl mx-auto mb-10 font-light leading-relaxed">
          100% Handmade Pizza Base crafted with love. Fresh ingredients,
          unbeatable taste, delivered to your doorstep.
        </p>

        {/* CTAs */}
        <div className="hero-reveal hero-reveal-delay-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/919736727000?text=Hi%20I%20want%20to%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="group cta-btn btn-glow-green flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-full font-bold text-base hover:shadow-xl hover:shadow-green-500/25"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Order on WhatsApp
            <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
          </a>

          <button
            onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="cta-btn flex items-center gap-3 bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold text-base hover:shadow-lg hover:shadow-white/10"
          >
            View Menu
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator">
        <span className="text-amber-300/50 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="text-amber-300/50" />
      </div>
    </section>
  );
};
