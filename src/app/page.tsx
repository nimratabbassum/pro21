// src/app/page.tsx

"use client";
import React, { useState } from "react";

const faqs = [
  {
    question: "Next.js kya hai?",
    answer:
      "Next.js ek React framework hai jo server-side rendering aur static site generation support karta hai.",
  },
  {
    question: "Tailwind CSS kyu use karein?",
    answer:
      "Tailwind CSS ek utility-first CSS framework hai jo fast aur responsive UI design banane me help karta hai.",
  },
  {
    question: "Vercel par deploy kaise karte hain?",
    answer:
      "Apna Next.js project GitHub par push karein aur Vercel ke saath connect karke one-click deployment kar sakte hain.",
  },
  {
    question: "Freelancing shuru kaise karein?",
    answer:
      "Aapko skills aur portfolio banana hoga, phir platforms jaise Upwork, Fiverr aur LinkedIn par clients se connect karein.",
  },
];

const Home = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800">FAQs</h1>
        <p className="mt-4 text-lg text-gray-600">
          Ye Next.js + Tailwind CSS ka 17th design hai. Isme FAQ accordion hai.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow p-6 cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-800">{faq.question}</h2>
              <span className="text-gray-500 text-xl">
                {openIndex === index ? "−" : "+"}
              </span>
            </div>
            {openIndex === index && (
              <p className="mt-4 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
};

export default Home;
