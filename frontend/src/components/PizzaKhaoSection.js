import { Flame } from "lucide-react";

export const PizzaKhaoSection = () => {
  return (
    <section id="franchise" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#2D1810]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px] orb-drift" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-red-600 rounded-full blur-[100px] orb-drift-delay" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="text-center lg:text-left" data-aos="fade-right" data-aos-duration="800">
            <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-300 text-xs font-bold px-4 py-2 rounded-full mb-6 tracking-wider">
              <Flame size={14} />
              SPECIAL OFFER
            </div>
            <h2 className="font-brand text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 leading-tight">
              15 Min Pizza Khao
            </h2>
            <div className="flex items-baseline gap-3 justify-center lg:justify-start mb-6">
              <span className="text-6xl sm:text-7xl font-black text-amber-400" data-aos="zoom-in" data-aos-delay="300">₹5100</span>
              <span className="text-2xl font-bold text-amber-300/70">Pao!</span>
            </div>
            <p className="text-amber-100/60 text-lg max-w-md mx-auto lg:mx-0 mb-8">
              Can you finish a pizza in 15 minutes? Take the challenge and win big!
              Special arrangements for outdoor catering, birthday parties, school & college fairs, and more.
            </p>
            <a
              href="https://wa.me/919736727000?text=Hi%20I%20want%20to%20know%20about%20Pizza%20Khao%20offer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 cta-btn btn-glow bg-amber-500 hover:bg-amber-400 text-[#1A0E08] px-8 py-4 rounded-full font-bold text-base hover:shadow-xl hover:shadow-amber-500/30"
            >
              Know More &rarr;
            </a>
          </div>

          {/* Right - Visual Display */}
          <div className="relative" data-aos="fade-left" data-aos-delay="200" data-aos-duration="800">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 animate-float-slow">
              {/* Rotating ring */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-amber-500/30 animate-spin-slow" />
              {/* Inner circle */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-500/20 to-red-600/20 backdrop-blur-sm border border-amber-400/20 flex flex-col items-center justify-center">
                <p className="text-amber-300/70 text-sm font-medium mb-1">Flat</p>
                <p className="font-brand text-5xl font-black text-white">₹5100</p>
                <p className="text-amber-300/70 text-sm font-medium mt-1">Win Prize</p>
                <div className="mt-3 w-16 h-0.5 bg-amber-500/30 rounded-full" />
                <p className="text-amber-200/50 text-xs mt-2 tracking-wider">15 MIN CHALLENGE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Franchise Banner */}
        <div
          className="mt-20 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h3 className="font-brand text-2xl sm:text-3xl font-bold text-white mb-3">
            Franchise Opportunities
          </h3>
          <p className="text-amber-100/60 mb-6 max-w-2xl mx-auto">
            Join the Hungerz family! We have outlets across Kalka, Hamirpur, Mahilpur, Nangal,
            New Shimla, Palampur, Sanjauli, Solan, Sundernagar & Una.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:8268700007"
              className="cta-btn bg-amber-500/15 border border-amber-400/30 text-amber-300 px-6 py-3 rounded-full font-semibold text-sm hover:bg-amber-500/25"
            >
              Call: 82687-00007
            </a>
            <a
              href="tel:8091300000"
              className="cta-btn bg-amber-500/15 border border-amber-400/30 text-amber-300 px-6 py-3 rounded-full font-semibold text-sm hover:bg-amber-500/25"
            >
              Call: 80913-00000
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
