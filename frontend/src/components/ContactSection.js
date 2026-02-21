import { contactData } from "../data/mock";
import { MapPin, Phone, Globe } from "lucide-react";

const cards = [
  {
    icon: MapPin,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-700",
    title: "Our Address",
    content: (
      <p className="text-[#6B4C3B] text-sm leading-relaxed">
        {contactData.address}
      </p>
    ),
  },
  {
    icon: Phone,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    title: "Call Us",
    content: (
      <div className="space-y-2">
        {contactData.phones.map((phone) => (
          <a
            key={phone}
            href={`tel:${phone.replace(/-/g, '')}`}
            className="block text-[#6B4C3B] text-sm hover:text-red-600 transition-colors duration-300 font-medium"
          >
            {phone}
          </a>
        ))}
      </div>
    ),
  },
  {
    icon: Globe,
    iconBg: "bg-green-50",
    iconColor: "text-green-700",
    title: "Order Online",
    content: (
      <>
        <p className="text-[#6B4C3B] text-sm mb-2">Available on Zomato & Swiggy</p>
        <p className="text-[#8B6F5E] text-xs">Min. order ₹200 for delivery</p>
      </>
    ),
  },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="relative py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block bg-amber-50 text-amber-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide border border-amber-200">
            GET IN TOUCH
          </span>
          <h2 className="font-brand text-4xl sm:text-5xl font-black text-[#2D1810] mb-4">
            Visit <span className="text-red-600">Us</span>
          </h2>
          <p className="text-[#6B4C3B] text-lg max-w-lg mx-auto">
            Hot & Fresh Food with Clean & Hygienic Kitchen
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group food-card bg-white rounded-2xl p-8 text-center shadow-lg shadow-amber-900/5 border border-amber-100"
                data-aos="fade-up"
                data-aos-delay={i * 120}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 ${card.iconBg} rounded-2xl mb-5 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon size={24} className={`${card.iconColor} icon-bounce`} />
                </div>
                <h3 className="text-lg font-bold text-[#2D1810] mb-3">{card.title}</h3>
                {card.content}
              </div>
            );
          })}
        </div>

        {/* Complaint Line */}
        <div className="mt-10 text-center" data-aos="fade-up" data-aos-delay="400">
          <p className="text-[#8B6F5E] text-sm">
            For any complaint: <a href={`tel:${contactData.complaintPhone.replace(/-/g, '')}`} className="text-red-600 font-semibold hover:underline">{contactData.complaintPhone}</a>
          </p>
        </div>
      </div>
    </section>
  );
};
