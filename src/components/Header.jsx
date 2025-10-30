import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`bg-[#ffffff] pt-[20px] pr-[70px] pb-[20px] pl-[70px] flex flex-col gap-0 items-center justify-start w-full fixed left-0 top-0 z-50 transition-shadow duration-300 ${
        isScrolled ? "shadow-[0px_0px_5px_0px_rgba(0,0,0,0.30)]" : ""
      }`}
    >
      <div className="flex flex-row items-center justify-between w-[100%] shrink-0 max-w-[1300px] relative">
        <Link to="/" className="flex items-center">
          <span className="text-[#0e0e11] text-2xl font-light" style={{ fontFamily: "'Roboto', sans-serif" }}>
            AlloTalent
          </span>
        </Link>

        <div className="flex flex-row gap-8 items-center justify-center">
          <a href="#benefits" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
            Benefits
          </a>
          <a href="#how-it-works" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
            How it works
          </a>
          <a href="#features" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
            Features
          </a>
          <a href="#faqs" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
            FAQs
          </a>
        </div>

        <div className="flex flex-row gap-4 items-center">
          <Link to="/contact" className="bg-[#0e0e11] rounded-[100px] border-solid border-[#0e0e11] border-2 pt-2.5 pr-6 pb-2.5 pl-6 cursor-pointer hover:bg-[#404040] transition-colors">
            <span className="text-[#ffffff] text-sm font-medium">Book Demo</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
