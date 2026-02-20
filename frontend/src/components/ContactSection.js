import { contactData } from "../data/mock";
import { MapPin, Phone, Globe, MessageCircle } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="relative py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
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
          {/* Address Card */}
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg shadow-amber-900/5 border border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 fade-up">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-50 rounded-2xl mb-5">
              <MapPin size={24} className="text-amber-700" />
            </div>
            <h3 className="text-lg font-bold text-[#2D1810] mb-3">Our Address</h3>
            <p className="text-[#6B4C3B] text-sm leading-relaxed">
              {contactData.address}
            </p>
          </div>

          {/* Phone Card */}
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg shadow-amber-900/5 border border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center justify-center w-14 h-14 bg-red-50 rounded-2xl mb-5">
              <Phone size={24} className="text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-[#2D1810] mb-3">Call Us</h3>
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
          </div>

          {/* Online Card */}
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg shadow-amber-900/5 border border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-50 rounded-2xl mb-5">
              <Globe size={24} className="text-green-700" />
            </div>
            <h3 className="text-lg font-bold text-[#2D1810] mb-3">Order Online</h3>
            <p className="text-[#6B4C3B] text-sm mb-2">Available on Zomato & Swiggy</p>
            <p className="text-[#8B6F5E] text-xs">Min. order ₹200 for delivery</p>
          </div>
        </div>

        {/* Complaint Line */}
        <div className="mt-10 text-center fade-up">
          <p className="text-[#8B6F5E] text-sm">
            For any complaint: <a href={`tel:${contactData.complaintPhone.replace(/-/g, '')}`} className="text-red-600 font-semibold hover:underline">{contactData.complaintPhone}</a>
          </p>
        </div>
      </div>
    </section>
  );
};
