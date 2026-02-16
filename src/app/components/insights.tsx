'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const insights = [
{
  title: "Imegera: AI Image Generator with Secure Credits & Payments",
  date: "October 15, 2025",
  image: "/images/imegera.png",
  description: "Imegera is a full-stack AI image generation platform that transforms text prompts into high-quality visuals using advanced AI APIs. It features JWT-based authentication, a secure credit system with Razorpay payments, and persistent image history storage. The platform includes a modern animated UI for an engaging and seamless user experience."
}, 
{
  title: "Sales Forecasting Dashboard: Predict Future Trends with Confidence",
  date: "July 2, 2025",
  image: "/images/salesforecasting.png",
  description: "This interactive dashboard uses CSV input to visualize past sales data and forecast future performance with smooth trend curves and growth analysis. It includes dynamic graphs, growth suggestions, and cultural insights through CHARMS analysis — all styled for an engaging experience."
},
 

{
  title: "Smart Grocery & Expiry Tracker: Reduce Waste, Stay Fresh",
  date: "July 2, 2025",
  image: "/images/smartgrocery.png", 
  description: "A modern, minimalistic PWA that helps you track grocery items, their expiry dates, and reduce food waste. It features dark mode, auto-suggestions, expiry countdown, smart color coding, and works offline — all packed in a beautiful UI."
}
  
]

export default function Component() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextInsight = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % insights.length)
  }

  const prevInsight = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + insights.length) % insights.length)
  }

  return (
    <div id = "projects"className="min-h-screen bg-black text-white p-6 md:p-12 flex items-center justify-center">
      <div className="max-w-7xl w-full">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-2 h-2 bg-white rounded-full" />
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide" style={{ fontFamily: 'Arial, sans-serif' }}>PROJECT INSIGHTS</h1>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          >
            <div className="order-2 md:order-1">
              <motion.img
                src={insights[currentIndex].image}
                alt={insights[currentIndex].title}
                className="w-full h-[400px] object-cover rounded-lg shadow-2xl relative z-20" // Increase z-index
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <motion.h2
                className="text-3xl md:text-4xl font-bold leading-tight"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {insights[currentIndex].title}
              </motion.h2>
              <motion.p
                className="text-gray-400"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {insights[currentIndex].date}
              </motion.p>
              <motion.p
                className="text-gray-300 leading-relaxed"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {insights[currentIndex].description}
              </motion.p>
              <motion.div
                className="flex space-x-4"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <button
                  onClick={prevInsight}
                  className="px-6 py-3 bg-white text-black rounded-full font-semibold flex items-center transition-transform hover:scale-105"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Previous
                </button>
                <button
                  onClick={nextInsight}
                  className="px-6 py-3 bg-white text-black rounded-full font-semibold flex items-center transition-transform hover:scale-105"
                >
                  Next
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          {insights.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full mx-1 transition-all ${
                index === currentIndex ? 'bg-white scale-125' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}