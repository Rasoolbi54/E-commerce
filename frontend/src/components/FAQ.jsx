import React, { useState } from "react";
import { IoAdd, IoRemove } from "react-icons/io5";

const faqData = [
  {
    question: "How do I find the right clothing size?",
    answer:
      "We provide detailed size charts on every product page. Measure your bust, waist, and hips, then compare them to our chart for the best fit. If you’re between sizes, we recommend sizing up for comfort.",
  },
  {
    question: "What materials are your clothes made from?",
    answer:
      "Our garments are made from a variety of fabrics, including cotton, linen, polyester blends, and sustainable materials like organic cotton and bamboo. Check the product description for specific fabric details.",
  },
  {
    question: "How should I care for my clothes to make them last longer?",
    answer:
      "Always follow the care label instructions. For most items, cold washing and air drying will preserve the fabric and colors longer. Avoid harsh detergents and high-heat drying to prevent shrinkage or damage.",
  },
  {
    question: "Do you accept returns or exchanges?",
    answer:
      "Yes, we accept returns and exchanges within 14 days of delivery as long as the clothing is unworn, unwashed, and in its original packaging with tags attached.",
  },
  {
    question: "How long will it take to receive my order?",
    answer:
      "Orders are usually processed within 1-2 business days. Delivery typically takes 3-7 business days depending on your location and shipping method.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0); // first one open by default

  const toggleFAQ = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="max-w-6xl mx-auto pt-4 py-16 font-libre">
      <h2 className="text-xl md:text-3xl font-bold text-center mb-8 border-b-4 border-[#670D2F] w-fit mx-auto">
        Frequently Asked Questions
      </h2>

      {faqData.map((item, index) => (
        <div
          key={index}
          className="border border-gray-200 mb-4 rounded text-xs sm:text-sm"
        >
          <div
            onClick={() => toggleFAQ(index)}
            className={`flex justify-between items-center cursor-pointer px-6 py-4 ${
              activeIndex === index
                ? "text-[#670D2F] bg-gray-50 font-semibold"
                : "text-black"
            }`}
          >
            <p>{item.question}</p>
            <button className="bg-[#670D2F] text-white p-1">
              {activeIndex === index ? (
                <IoRemove size={20} />
              ) : (
                <IoAdd size={20} />
              )}
            </button>
          </div>

          {activeIndex === index && (
            <div className="px-6 py-4 text-gray-600 leading-relaxed bg-white border-t border-gray-200">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default FAQ;
