"use client";

import { useState } from "react";

const industries = [
  {
    id: "it",
    title: "IT translations",
    content:
      "Professional translations in information technology are key to the success of various IT products and services. Want to conquer international markets? Then professional internationalization of your texts is essential. We ensure smooth integration of texts for users speaking different languages to preserve the Look & Feel of your IT solution.",
  },
  {
    id: "marketing",
    title: "Marketing translations",
    content:
      "Marketing is dynamic. Dynamics require adapted solutions for each market. Advertising messages are the difference between success and failure in the marketing mix of a modern business. We combine inspiring messages, natural adaptability and a specialized approach.",
  },
  {
    id: "web",
    title: "Web content translations",
    content:
      "Good and accurate translation of website content is a foundation that guarantees an excellent user experience. We strive to preserve the information your site conveys to users and provide high specialization, quality and specialized glossaries.",
  },
  {
    id: "games",
    title: "Game translations",
    content:
      "Game and mobile app translations are among the most diverse projects we execute. Thanks to our professional approach, you can be 100% sure that users enjoy your product in every aspect of the gameplay. We constantly enrich our terminology glossaries for perfect user experience.",
  },
  {
    id: "finance",
    title: "Financial documents",
    content:
      "In an increasingly global world, expert approach to translating financial documentation is essential. We guarantee 100% satisfaction with premium quality for financial document translation, with accuracy, meeting deadlines and excellent knowledge of current terminology.",
  },
  {
    id: "technical",
    title: "Technical translations",
    content:
      "Technical documentation translation often requires excellent knowledge of specific linguistics for successful 1:1 transfer of information. Whether machinery, manufacturing, automotive or user manuals — we deliver exceptional accuracy with our expert team.",
  },
  {
    id: "legal",
    title: "Legal translations",
    content:
      "Translation of specialized legal documentation is among the top challenges for any translation agency. Attention to detail and translation accuracy are key. We offer strictly profiled experts with rich linguistic capacity so nothing is left to chance.",
  },
  {
    id: "medical",
    title: "Medical translations",
    content:
      "Medical translations are not just important — they are often a matter of life and death. Choosing a professional agency with a high level of expertise is mandatory. Our team has extensive experience with medical and pharmaceutical documents. We guarantee excellent results through double-checking of all translated texts.",
  },
];

export function Industries() {
  const [openId, setOpenId] = useState<string | null>("it");

  return (
    <section id="industries" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-12">Industries</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {industries.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => setOpenId(openId === ind.id ? null : ind.id)}
              className={`p-4 rounded-xl text-left font-medium transition ${
                openId === ind.id
                  ? "bg-accent-navy text-white shadow-lg"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {ind.title}
            </button>
          ))}
        </div>
        {openId && (
          <div className="bg-white rounded-xl p-6 lg:p-8 border border-slate-200 shadow-sm">
            <p className="text-slate-600 leading-relaxed">
              {industries.find((i) => i.id === openId)?.content}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
