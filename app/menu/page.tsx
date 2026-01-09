"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const coffeeItems = [
  {
    id: 1,
    name: "Espresso",
    description: "A concentrated coffee beverage brewed by forcing hot water through finely-ground coffee beans. Bold, rich, and full-bodied.",
    price: "$3.50",
    category: "Hot"
  },
  {
    id: 2,
    name: "Cold Brew",
    description: "Smooth and refreshing coffee steeped in cold water for 12+ hours. Less acidic with a naturally sweet flavor profile.",
    price: "$4.75",
    category: "Cold"
  },
  {
    id: 3,
    name: "Latte",
    description: "Espresso with steamed milk and a light layer of foam. Creamy, smooth, and perfectly balanced.",
    price: "$5.25",
    category: "Hot"
  },
  {
    id: 4,
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and foam. Rich espresso flavor with a velvety texture.",
    price: "$5.00",
    category: "Hot"
  },
  {
    id: 5,
    name: "Americano",
    description: "Espresso shots topped with hot water. Bold flavor with a smooth finish, perfect for those who love strong coffee.",
    price: "$4.00",
    category: "Hot"
  },
  {
    id: 6,
    name: "Mocha",
    description: "Espresso combined with rich chocolate and steamed milk, topped with whipped cream. Indulgent and decadent.",
    price: "$5.75",
    category: "Hot"
  }
];

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Sticky Navigation with Glassmorphism */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-orange-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link href="/" className="text-2xl font-bold text-orange-500 hover:text-orange-400 transition-colors">
                Midnight Brew
              </Link>
            </motion.div>
            <div className="hidden md:flex space-x-8">
              <motion.a
                href="/"
                whileHover={{ scale: 1.1 }}
                className="hover:text-orange-500 transition-colors"
              >
                Home
              </motion.a>
              <motion.a
                href="/menu"
                whileHover={{ scale: 1.1 }}
                className="text-orange-500 font-semibold"
              >
                Menu
              </motion.a>
              <motion.a
                href="/#about"
                whileHover={{ scale: 1.1 }}
                className="hover:text-orange-500 transition-colors"
              >
                About
              </motion.a>
              <motion.a
                href="/#contact"
                whileHover={{ scale: 1.1 }}
                className="hover:text-orange-500 transition-colors"
              >
                Contact
              </motion.a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
              Our Menu
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover our carefully crafted selection of premium coffee beverages
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 px-6 pb-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coffeeItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="group"
              >
                <div className="h-full backdrop-blur-md bg-black/30 border border-orange-500/20 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300 flex flex-col">
                  {/* Category Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 text-xs font-semibold bg-orange-500/20 text-orange-400 rounded-full border border-orange-500/30">
                      {item.category}
                    </span>
                    <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                      <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
                      </svg>
                    </div>
                  </div>

                  {/* Coffee Name */}
                  <h3 className="text-2xl font-bold mb-3 text-orange-500 group-hover:text-orange-400 transition-colors">
                    {item.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                    {item.description}
                  </p>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between pt-4 border-t border-orange-500/10">
                    <div className="text-2xl font-bold text-orange-500">
                      {item.price}
                    </div>
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(249, 115, 22, 0.5)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                      </svg>
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-500/20 py-12 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold text-orange-500 mb-4 md:mb-0">Midnight Brew</div>
            <div className="text-gray-400 text-sm">
              © 2024 Midnight Brew. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
