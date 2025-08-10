import React from "react";
import {
  IoCarSportOutline,
  IoKeyOutline,
  IoReloadOutline,
  IoHelpCircleOutline,
} from "react-icons/io5";

const policies = [
  {
    icon: <IoCarSportOutline size={40} className="[#670D2F]" />,
    title: "FREE SHIPPING",
    description: (
      <>
        <span className="font-medium">Free shipping</span> on all Prepaid
        orders above ₹499. We charge Extra <span className="font-medium">₹50</span> for all COD orders.
      </>
    ),
  },
  {
    icon: <IoHelpCircleOutline size={40} className="text-[#670D2F]" />,
    title: "SUPPORT",
    description: "Contact us Between 10AM to 6PM",
  },
  {
    icon: <IoReloadOutline size={40} className="text-[#670D2F]" />,
    title: "7 DAYS RETURN",
    description: "Simple returns within 7 days if the items are defective.",
  },
  {
    icon: <IoKeyOutline size={40} className="text-[#670D2F]" />,
    title: "100% PAYMENT SECURE",
    description: "We ensure secure payment with Razorpay",
  },
];

function OurPolicies() {
  return (
    <div className="py-12 font-libre">
      {/* Slider container for mobile */}
      <div className="flex overflow-x-auto gap-1 snap-x sm:flex-wrap sm:justify-between  sm:overflow-visible">
        {policies.map((policy, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-72 snap-center  rounded-xl  flex gap-4 items-start"
          >
            <div className="mt-1">{policy.icon}</div>
            <div className="text-left">
              <p className="font-semibold text-lg text-black">{policy.title}</p>
              <p className="text-sm text-gray-800 leading-relaxed">
                {policy.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OurPolicies;
