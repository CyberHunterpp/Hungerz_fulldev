import { useState, useCallback } from "react";
import { menuData } from "../data/mock";
import { ChevronRight } from "lucide-react";

const categories = Object.keys(menuData);

const SizedMenuCard = ({ item, sizes, delay }) => (
  <div
    className="group menu-card bg-white rounded-xl border border-amber-100 p-5 hover:border-amber-200 stagger-card"
    style={{ animationDelay: `${delay}s` }}
  >
    <div className="flex items-start justify-between mb-3">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
          </span>
          <h4 className="font-bold text-[#2D1810] text-base group-hover:text-red-700 transition-colors duration-300">
            {item.name}
          </h4>
        </div>
        <p className="text-sm text-[#8B6F5E] ml-6">{item.desc}</p>
      </div>
    </div>
    <div className="flex gap-2 mt-3 ml-6">
      {Object.entries(sizes).map(([size, price], i) => (
        <div
          key={size}
          className="flex-1 text-center bg-amber-50/80 rounded-lg py-2 px-2 border border-amber-100/50 group-hover:bg-amber-50 transition-colors duration-300 price-pop"
          style={{ animationDelay: `${delay + 0.15 + i * 0.08}s` }}
        >
          <p className="text-[10px] text-[#8B6F5E] font-medium uppercase tracking-wider">{size}</p>
          <p className="text-sm font-bold text-[#2D1810]">₹{price}</p>
        </div>
      ))}
    </div>
  </div>
);

const ManiaMenuCard = ({ item, delay }) => (
  <div
    className="group menu-card bg-white rounded-xl border border-amber-100 p-4 hover:border-amber-200 flex items-center justify-between stagger-card"
    style={{ animationDelay: `${delay}s` }}
  >
    <div className="flex items-center gap-2">
      <span className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center">
        <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
      </span>
      <h4 className="font-semibold text-[#2D1810] text-sm group-hover:text-red-700 transition-colors duration-300">
        {item.name}
      </h4>
    </div>
    <span
      className="font-bold text-[#2D1810] text-sm price-pop"
      style={{ animationDelay: `${delay + 0.1}s` }}
    >
      ₹{item.price}
    </span>
  </div>
);

export const MenuSection = () => {
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [tabKey, setTabKey] = useState(0);
  const data = menuData[activeTab];

  const switchTab = useCallback((cat) => {
    setActiveTab(cat);
    setTabKey((k) => k + 1); // force re-mount for animation
  }, []);

  return (
    <section id="menu" className="relative py-24 bg-[#FFFAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="inline-block bg-amber-50 text-amber-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide border border-amber-200">
            OUR MENU
          </span>
          <h2 className="font-brand text-4xl sm:text-5xl font-black text-[#2D1810] mb-4">
            Explore Our <span className="text-red-600">Menu</span>
          </h2>
          <p className="text-[#6B4C3B] text-lg max-w-lg mx-auto">
            Handcrafted with love, served with joy. Choose from our wide range.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" data-aos="fade-up" data-aos-delay="100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => switchTab(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-400 ${
                activeTab === cat
                  ? "bg-[#2D1810] text-amber-100 shadow-lg shadow-amber-900/20 scale-105"
                  : "bg-white text-[#6B4C3B] border border-amber-200 hover:border-amber-400 hover:text-[#2D1810] hover:scale-[1.03]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items with tab-content-fade */}
        <div key={tabKey} className="tab-content-fade">
          {activeTab === "Mania Range" ? (
            <div>
              {/* Singles */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#2D1810] flex items-center gap-2">
                    <ChevronRight size={18} className="text-amber-500" />
                    Singles
                  </h3>
                  <span className="bg-red-50 text-red-600 text-sm font-bold px-4 py-1.5 rounded-full price-pop" style={{ animationDelay: '0.2s' }}>
                    Combo 5 for ₹{data.comboPrices.singles}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {data.singles.map((item, i) => (
                    <ManiaMenuCard key={item.name} item={item} delay={i * 0.06} />
                  ))}
                </div>
              </div>
              {/* Doubles */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#2D1810] flex items-center gap-2">
                    <ChevronRight size={18} className="text-amber-500" />
                    Doubles
                  </h3>
                  <span className="bg-red-50 text-red-600 text-sm font-bold px-4 py-1.5 rounded-full price-pop" style={{ animationDelay: '0.3s' }}>
                    Combo 8 for ₹{data.comboPrices.doubles}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {data.doubles.map((item, i) => (
                    <ManiaMenuCard key={item.name} item={item} delay={0.1 + i * 0.06} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.items.map((item, i) => (
                  <SizedMenuCard key={item.name} item={item} sizes={data.sizes} delay={i * 0.08} />
                ))}
              </div>
              {data.familyPizza && (
                <div
                  className="mt-8 bg-gradient-to-r from-[#2D1810] to-[#4A2C1A] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 stagger-card"
                  style={{ animationDelay: `${data.items.length * 0.08 + 0.1}s` }}
                >
                  <div>
                    <p className="text-amber-300/70 text-sm font-medium mb-1">Family Special</p>
                    <h4 className="text-white text-lg font-bold">{data.familyPizza.note}</h4>
                  </div>
                  <div
                    className="text-3xl font-black text-amber-400 price-pop"
                    style={{ animationDelay: `${data.items.length * 0.08 + 0.3}s` }}
                  >
                    ₹{data.familyPizza.price}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
