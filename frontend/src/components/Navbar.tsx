import { useState, useEffect } from "react";

interface NavbarProps {
  onMenuSelect: (page: string) => void;
  activePage: string;
}

const navLinks = ["Menu"];

const Navbar = ({ onMenuSelect, activePage }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (link: string) => {
    onMenuSelect(link);
    setIsOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-16 transition-all duration-300 border-b border-white/10 ${
          scrolled ? "bg-gray-950/90 backdrop-blur-md shadow-lg" : "bg-gray-950"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-sm">
            🔥
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            Calorie<span className="text-orange-500">Hub</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleLinkClick(link)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
                activePage === link
                  ? "text-orange-500 bg-orange-500/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 p-2 rounded-lg bg-gray-800 border border-white/10 hover:bg-orange-500/10 transition-colors duration-200"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${
              isOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-full h-0.5 bg-white rounded-full transition-all duration-300 ${
              isOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${
              isOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-16 left-0 right-0 z-40 md:hidden bg-gray-950/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 p-3">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleLinkClick(link)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-widest text-left transition-all duration-200 ${
                activePage === link
                  ? "text-orange-500 bg-orange-500/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  activePage === link ? "bg-orange-500" : "bg-gray-600"
                }`}
              />
              {link}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;