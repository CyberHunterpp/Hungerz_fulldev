import { offersData, images } from "../data/mock";
import { Flame, Pizza, Cake, UtensilsCrossed } from "lucide-react";

const iconMap = {
  burger: Flame,
  pizza: Pizza,
  cake: Cake,
  meal: UtensilsCrossed,
};

const imageMap = {
  burger: images.burger,
  pizza: images.pizza,
  cake: images.lavaCake,
  meal: images.heroAlt,
};

export const OffersSection = () => {
  return (
    <section id="offers" className="relative py-24 bg-[#FFF8F0]">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[#1A0E08]" style={{
        clipPath: 'ellipse(60% 100% at 50% 0%)'
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
          <span className="inline-block bg-red-50 text-red-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide">
            HOT DEALS
          </span>
          <h2 className="font-brand text-4xl sm:text-5xl font-black text-[#2D1810] mb-4">
            Featured Offers
          </h2>
          <p className="text-[#6B4C3B] text-lg max-w-lg mx-auto">
            Unbeatable prices on your favorites. Don't miss out!
          </p>
        </div>

        {/* Offer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offersData.map((offer, index) => {
            const Icon = iconMap[offer.icon];
            const img = imageMap[offer.icon];
            return (
              <div
                key={offer.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-amber-900/5 hover:shadow-2xl hover:shadow-amber-900/15 transition-all duration-500 hover:-translate-y-2 fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={img}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D1810]/80 to-transparent" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2.5 shadow-md">
                    <Icon size={18} className="text-red-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-sm text-[#8B6F5E] font-medium mb-1">{offer.subtitle}</p>
                  <h3 className="text-xl font-bold text-[#2D1810] mb-2">{offer.title}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-red-600">{offer.price}</span>
                    <span className="text-sm text-[#8B6F5E]">onwards</span>
                  </div>
                </div>

                {/* Hover accent bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            );
          })}
        </div>

        {/* Buy 1 Get 1 Banner */}
        <div className="mt-16 relative bg-[#2D1810] rounded-3xl overflow-hidden fade-up">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-500 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="relative flex flex-col md:flex-row items-center justify-between p-8 md:p-12 gap-8">
            <div>
              <div className="inline-block bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-wider">
                EVERY WEDNESDAY
              </div>
              <h3 className="font-brand text-3xl sm:text-4xl font-black text-white mb-2">
                Buy 1 Get 1 <span className="text-amber-400">FREE</span>
              </h3>
              <p className="text-amber-100/60 text-base max-w-md">
                Medium Pizza will be Complimentary. Valid on Veg 1, 2 & 3 Category.
              </p>
            </div>
            <a
              href="https://wa.me/919736727000?text=Hi%20I%20want%20to%20order%20Wednesday%20BOGO"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 bg-amber-500 hover:bg-amber-400 text-[#1A0E08] px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-1"
            >
              Claim Offer &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
