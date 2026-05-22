import React from "react";
import { motion } from "framer-motion";
import { Leaf, Clock, Globe, Plus } from "lucide-react";
import family from "./assets/family.jpg";

import base from "./assets/basec.png";
import fambox from "./assets/fambox.jpg";
import crepe from "./assets/crepe.jpg";
import cup from "./assets/cup.jpg";

import pist from "./assets/pistcrepe.jpg";
import strawberry from "./assets/strawberry.png";
import berry from "./assets/berry.png";
import blue from "./assets/blue.png";
const brandRed = "#C1121F";
const darkBrown = "#2B1A13";
const warmCream = "#FDF8F0";

const menuItems = [
  {
    name: "pistachio crepe",
    img: pist,
  },
  {
    name: "Pancake",
    img: crepe,
  },
  {
    name: "Berry cheescake",
    img: cup,
  },
];

const features = [
  {
    title: "Premium Ingredients",
    desc: "Made with the finest quality ingredients.",
    icon: <Leaf size={28} />,
  },
  {
    title: "Made Fresh Daily",
    desc: "Crafted fresh every single day for you.",
    icon: <Clock size={28} />,
  },
  {
    title: "Loved Worldwide",
    desc: "Bringing smiles across the globe.",
    icon: <Globe size={28} />,
  },
];

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function DipNDipRedesign() {
  return (
    <div
      className="min-h-screen font-sans text-[#2B1A13]"
      style={{ backgroundColor: warmCream }}
    >
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="text-3xl font-extrabold tracking-tight">
            dip<span style={{ color: brandRed }}>n</span>dip
          </div>

          {/* Links (Desktop) */}
          <div className="hidden md:flex space-x-8 font-medium">
            <a href="#" className="hover:text-[#C1121F] transition-colors">
              Menu
            </a>
            <a href="#" className="hover:text-[#C1121F] transition-colors">
              Locations
            </a>
            <a href="#" className="hover:text-[#C1121F] transition-colors">
              Rewards
            </a>
            <a href="#" className="hover:text-[#C1121F] transition-colors">
              Catering
            </a>
          </div>

          {/* CTA */}
          <button
            style={{ backgroundColor: brandRed }}
            className="text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-red-900/20 hover:opacity-90 transition-opacity"
          >
            Order Now →
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16 px-6 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <motion.div
          className="flex-1 space-y-6 text-center md:text-left"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            The Art of <br /> the Dip.
          </h1>
          <p className="text-xl text-gray-600 max-w-md mx-auto md:mx-0">
            Indulge. Dip. Repeat. Experience chocolate in its purest, most
            artistic form, made to make you smile.
          </p>
          <button
            style={{ backgroundColor: brandRed }}
            className="text-white px-8 py-3.5 rounded-full font-semibold text-lg shadow-xl hover:scale-105 transition-transform"
          >
            Explore Menu →
          </button>
        </motion.div>

        <motion.div
          className="flex-1 w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Hero Image Placeholder */}
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl">
            <img
              src={fambox}
              alt="Chocolate Pour"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* --- FEATURES BAR --- */}
      <section className="border-y border-orange-900/10 bg-[#f7eedc] py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-center space-x-4">
              <div className="p-3 rounded-full bg-white text-[#2B1A13] shadow-sm">
                {feat.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg">{feat.title}</h3>
                <p className="text-sm text-gray-600">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- MENU GRID --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            What's Your Sweet Today?
          </h2>
          <p className="text-lg text-gray-600">
            Discover our world-famous desserts.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {menuItems.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-shadow group cursor-pointer border border-gray-50"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] mb-6">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex justify-between items-end px-2">
                <div>
                  <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                </div>
                <button
                  style={{ backgroundColor: brandRed }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  <Plus size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- CRAFT YOUR CREPE (Interactive Concept placeholder) --- */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] p-12 shadow-2xl flex flex-col items-center text-center">
          <h2 className="text-4xl font-serif mb-12">Craft Your Crepe</h2>

          <div className="relative w-full max-w-lg aspect-video flex items-center justify-center">
            {/* Center Crepe Image */}
            <img
              src={base}
              alt="Crepe"
              className="w-3/4 object-contain rounded-xl shadow-lg z-10"
            />
            {/* Floating Ingredients Placeholders */}
            <motion.img
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              src={strawberry}
              alt="strawberry"
              className="absolute top-0 left-10 w-12 h-12 md:w-16 md:h-16 object-cover"
            />
            <motion.img
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              src={berry}
              alt="berry"
              className="absolute top-10 right-10 w-12 h-12 md:w-16 md:h-16 object-cover"
            />
            <motion.img
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
              src={blue}
              alt="blue"
              className="absolute bottom-4 left-20 w-12 h-12 md:w-16 md:h-16  object-cover"
            />
            <motion.img
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              src={strawberry}
              alt="strawberry"
              className="absolute bottom-4 right-10 w-12 h-12 md:w-16 md:h-16 object-cover"
            />
          </div>
        </div>
      </section>

      {/* --- BRAND STORY --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-white rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-xl">
          <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              A Brand Built <br /> On Happiness
            </h2>
            <p className="text-gray-600 mb-10 text-lg">
              From one little café to a global dessert destination — we create
              moments that bring people together.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-10">
              <div>
                <h4
                  style={{ color: brandRed }}
                  className="text-3xl font-black mb-1"
                >
                  20+
                </h4>
                <p className="text-sm text-gray-500 font-medium">
                  Years of Happiness
                </p>
              </div>
              <div>
                <h4
                  style={{ color: brandRed }}
                  className="text-3xl font-black mb-1"
                >
                  30+
                </h4>
                <p className="text-sm text-gray-500 font-medium">Countries</p>
              </div>
              <div>
                <h4
                  style={{ color: brandRed }}
                  className="text-3xl font-black mb-1"
                >
                  Millions
                </h4>
                <p className="text-sm text-gray-500 font-medium">
                  Happy Guests
                </p>
              </div>
            </div>
            <div>
              <button
                style={{ backgroundColor: brandRed }}
                className="text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Our Journey →
              </button>
            </div>
          </div>
          <div className="md:w-1/2 h-96 md:h-auto">
            <img
              src={family}
              alt="Happy Family"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer
        style={{ backgroundColor: darkBrown }}
        className="text-white pt-20 pb-10 px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-3xl font-extrabold tracking-tight mb-6">
              dip<span style={{ color: brandRed }}>n</span>dip
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Franchise
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Help</h4>
            <ul className="space-y-4 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Legal</h4>
            <ul className="space-y-4 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Follow Us</h4>
            <div className="flex space-x-4 text-gray-300 mb-8">
              <a
                href="#"
                aria-label="Instagram"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors inline-flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M7.5 2C4.46 2 2 4.46 2 7.5v9C2 19.54 4.46 22 7.5 22h9c3.04 0 5.5-2.46 5.5-5.5v-9C22 4.46 19.54 2 16.5 2h-9Zm0 2h9c1.93 0 3.5 1.57 3.5 3.5v9c0 1.93-1.57 3.5-3.5 3.5h-9C5.57 20 4 18.43 4 16.5v-9C4 5.57 5.57 4 7.5 4Zm4.5 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM17.8 6.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors inline-flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.9.3-1.5 1.6-1.5H16.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7v3h3v8h3.5Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors inline-flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8ZM10 15.2V8.8l6 3.2-6 3.2Z" />
                </svg>
              </a>
            </div>
            <h4 className="font-bold mb-4 text-lg">Download Our App</h4>
            <div className="flex space-x-3">
              <img
                src="https://placehold.co/120x40/000/fff?text=App+Store"
                alt="App Store"
                className="rounded cursor-pointer"
              />
              <img
                src="https://placehold.co/120x40/000/fff?text=Google+Play"
                alt="Google Play"
                className="rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-700 text-center text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} dipndip. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Happiness in every dip.</p>
        </div>
      </footer>
    </div>
  );
}
