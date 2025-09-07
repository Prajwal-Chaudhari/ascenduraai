import { Sparkles } from "lucide-react";
import Marquee from "react-fast-marquee";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { MarqueImg } from "@/components/marquee-img";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="flex-col w-full pb-24 min-h-screen bg-black text-white">
      <Container>
        {/* Hero Section */}
        <div className="my-16 text-center space-y-6">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            {/* Gradient main title */}
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              ASCENDURA AI
            </span>
          </h2>

          <h3 className="text-xl md:text-2xl font-bold">
            <span className="text-blue-400">- A better way to</span>
          </h3>

          <p className="mt-4 text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
            Improve your interview chances and skills. Boost your interview
            performance with AI-driven insights. Discover a smarter way to
            prepare, practice, and stand out in today&apos;s competitive job
            market.
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Link to={"/generate"} className="w-full">
              <Button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 
                  hover:from-purple-700 hover:to-blue-700 text-white rounded-full shadow-lg">
                Start Practicing Now <Sparkles className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Stats Section */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">250k+</p>
              <p className="text-gray-400 text-sm">Offers Received</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">1.2M+</p>
              <p className="text-gray-400 text-sm">Interviews Aced</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">98%</p>
              <p className="text-gray-400 text-sm">Success Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">24/7</p>
              <p className="text-gray-400 text-sm">AI Support</p>
            </div>
          </div>
        </div>

        {/* Hero Image + Content Section */}
        <div className="flex flex-col md:flex-row items-center gap-6 mt-10 relative">
          {/* Image */}
          <div className="w-full md:w-2/3 rounded-2xl overflow-hidden shadow-xl flex justify-center relative">
            <img
              src="/assets/img/hero.jpeg"
              alt="Hero"
              className="w-full h-auto max-h-[500px] object-cover rounded-2xl"
            />
            {/* Overlay Badge */}
            <div className="absolute top-6 left-6 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-sm font-semibold shadow-md text-white">
              Interview Copilot&copy;
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full md:w-1/3 bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg text-left">
            <h2 className="text-white font-bold text-2xl">AI Analysis Action</h2>
            <p className="text-lg text-gray-200 mt-3 leading-relaxed">
              Advanced models provide insights into your interview performance
              and give you actionable outputs.
            </p>
            <Button className="mt-6 w-full px-8 py-4 text-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full">
              Generate Insights <Sparkles className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </Container>

      {/* Logos Marquee Section */}
      <div className="w-full my-16">
        <Marquee pauseOnHover gradient={false} speed={60}>
          <MarqueImg img="/assets/img/logo/firebase.png" />
          <MarqueImg img="/assets/img/logo/meet.png" />
          <MarqueImg img="/assets/img/logo/zoom.png" />
          <MarqueImg img="/assets/img/logo/microsoft.png" />
          <MarqueImg img="/assets/img/logo/tailwindcss.png" />
        </Marquee>
      </div>

      {/* Content Grid Section */}
      <Container className="py-16 space-y-10 text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold leading-snug">
          Unleash your potential with{" "}
          <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            personalized AI insights
          </span>{" "}
          and targeted interview practice.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="col-span-1 md:col-span-3">
            <img
              src="/assets/img/office.jpg"
              alt="Office"
              className="w-full max-h-96 rounded-xl object-cover shadow-lg"
            />
          </div>

          <div className="col-span-1 md:col-span-2 flex flex-col items-center md:items-start justify-center gap-6 bg-white/5 backdrop-blur-md rounded-xl p-6 shadow-lg">
            <p className="text-gray-300 text-base leading-relaxed">
              Transform the way you prepare, gain confidence, and boost your
              chances of landing your dream job. Let AI be your edge in
              today&apos;s competitive job market.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HomePage;
