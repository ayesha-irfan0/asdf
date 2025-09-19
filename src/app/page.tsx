import Image from "next/image";
import React from "react";

const Home: React.FC = () => (
  <main className="flex flex-col items-center justify-center text-center px-6 py-20">
    {/* Hero Text */}
    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
      Learning Made <span className="text-gray-500">Simple</span>
    </h1>
    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-10">
      Clarity Academy gives you focused, distraction-free education  
      with lessons designed for the modern learner.
    </p>

    {/* Hero Image */}
    <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow">
      <Image
        src="/clarity-hero.jpg"
        alt="Minimal learning workspace"
        width={1200}
        height={600}
        className="object-cover"
        priority
      />
    </div>
  </main>
);

export default Home;
