import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { TbTruckDelivery } from "react-icons/tb";
import { RiSecurePaymentLine } from "react-icons/ri";
import { MdOutlineSpatialTracking } from "react-icons/md";
import { FcSupport } from "react-icons/fc";

const features = [
  {
    title: "Fast Delivery",
    icon: <TbTruckDelivery />,
  },
  {
    title: "Secure Payment",
    icon: <RiSecurePaymentLine />,
  },
  {
    title: "Live Tracking",
    icon: <MdOutlineSpatialTracking />,
  },
  {
    title: "24/7 Support",
    icon:<FcSupport />,
  },
];


const Aboutus = () => {
  useEffect(() => {
    AOS.init({
      duration: 3000,
      once: true,
    });
  }, []);

  
  return (
   <div className="bg-[#f6f8fb] text-[#03373D] min-h-screen">

      {/* HERO */}
      <section className="relative h-[85vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
          alt="hero"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div data-aos="fade-up" className="relative z-10 text-white px-6">
          <h1 className="text-5xl md:text-4xl font-extrabold leading-tight">
            About Our Vision
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            We build fast, secure and smart delivery solutions for everyone in Bangladesh.
          </p>

          <button className="mt-8 bg-[#CAEB66] text-black px-4 py-2 rounded-full font-semibold hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </section>
       <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div data-aos="fade-right">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
            className="rounded-3xl shadow-2xl"
            alt="team"
          />
        </div>

        <div data-aos="fade-left">
          <p className="text-[#CAEB66] font-semibold tracking-widest uppercase">
            Who We Are
          </p>

          <h2 className="text-4xl font-bold mt-3 mb-6">
            Modern Logistics Platform
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            We provide end-to-end delivery solutions including parcel tracking,
            cash on delivery, and nationwide coverage with modern technology.
          </p>
        </div>
      </section>
        <section className="bg-[#03373D] text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "64+", l: "Districts" },
            { n: "12K+", l: "Customers" },
            { n: "5K+", l: "Deliveries" },
            { n: "99%", l: "Success" },
          ].map((s, i) => (
            <div
              key={i}
              data-aos="zoom-in"
              className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10"
            >
              <h3 className="text-4xl font-bold text-[#CAEB66]">{s.n}</h3>
              <p className="text-gray-300 mt-2">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14" data-aos="fade-up">
          <p className="text-[#CAEB66] font-semibold tracking-widest">
            WHY CHOOSE US
          </p>
          <h2 className="text-4xl font-bold mt-3">
            Smart & Reliable Service
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              data-aos="fade-up"
              className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition text-center"
            >
              <div className="text-4xl bg-amber-600 mb-4">{f.icon}</div>
              <h3 className="font-bold text-xl">{f.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="max-w-7xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-8">
        <div data-aos="fade-right" className="p-10 bg-white rounded-3xl shadow-xl">
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-gray-600">
            To provide fast, safe and affordable logistics service using modern technology.
          </p>
        </div>

        <div data-aos="fade-left" className="p-10 bg-[#03373D] text-white rounded-3xl shadow-xl">
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-gray-300">
            To become the most trusted delivery platform in Bangladesh.
          </p>
        </div>
      </section>
        <section className="px-6 pb-24">
        <div data-aos="zoom-in" className="max-w-6xl mx-auto bg-gradient-to-r from-[#03373D] to-[#0b5d67] text-white p-14 rounded-[40px] text-center">
          <h2 className="text-4xl font-bold">Ready to Start?</h2>
          <p className="text-gray-300 mt-4">
            Join with us and experience modern delivery service.
          </p>

          <button className="mt-8 bg-[#CAEB66] text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </section>

    </div>
  );
};

export default Aboutus;
