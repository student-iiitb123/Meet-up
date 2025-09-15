import React from "react";
import { Video, Share2, Shield, Smartphone } from "lucide-react"; // icons


const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition">
      <Icon className="w-12 h-12 text-blue-600 mb-4" />
      <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      <p className="mt-2 text-gray-600 text-sm">{description}</p>
    </div>
  );
};


const Features = () => {
  const features = [
    {
      icon: Video,
      title: "HD Video & Audio",
      description: "Crystal clear video and sound for your meetings.",
    },
    {
      icon: Share2,
      title: "Screen Sharing",
      description: "Share your screen easily with one click.",
    },
    {
      icon: Shield,
      title: "Secure & Encrypted",
      description: "Your conversations are safe and protected.",
    },
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description: "Works on mobile, tablet, and desktop devices.",
    },
  ];

  return (
    <section className="px-8 md:px-16 py-20 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Powerful Features
        </h2>
        <p className="mt-3 text-gray-600">
          Everything you need to stay connected with your team.
        </p>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Features;
