import React, { useState, useEffect } from "react";
import img from "../assets/images/peana.svg";
import star from "../assets/images/t.png";
import logo from "../assets/newlogo.png";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { IoIosArrowDown } from "react-icons/io";

const Header = () => {
  const [nav, setnav] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  
  // Animation states
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [isLogoVisible, setIsLogoVisible] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const [isButtonVisible, setIsButtonVisible] = useState(false);
  
  const navigate = useNavigate();

  const scrollToMockTest = () => {
    navigate("/buy-pte-voucher");
    setTimeout(() => {
      const element = document.getElementById("practicemocktests");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 1000);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileDropdownOpen(false);
  };

  const toggleMobileDropdown = () => {
    setIsMobileDropdownOpen(!isMobileDropdownOpen);
  };

  // Animation effects
  useEffect(() => {
    const timer1 = setTimeout(() => setIsBannerVisible(true), 100);
    const timer2 = setTimeout(() => setIsLogoVisible(true), 300);
    const timer3 = setTimeout(() => setIsNavVisible(true), 500);
    const timer4 = setTimeout(() => setIsButtonVisible(true), 700);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <div className=" sticky top-0 z-50 bg-white">
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        .animate-slide-down {
          animation: slideDown 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-scale {
          animation: fadeInScale 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-left {
          animation: slideInFromLeft 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-right {
          animation: slideInFromRight 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-pulse-hover:hover {
          animation: pulse 0.6s ease-in-out;
        }
      `}</style>
      
      <div className={`py-2 flex w-full items-center justify-center text-white bg-primary transition-all duration-700 ease-out transform ${
        isBannerVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 -translate-y-4'
      }`}>
        <div className="animate-fade-scale">
          <img src={img} alt="" className="h-6 transition-transform duration-300 hover:scale-110" />
        </div>
        <div className="text-[8px] md:text-sm font-medium poppins flex items-center gap-2 animate-slide-left">
          <img src={star} alt="" className="mx-4 transition-transform duration-300 hover:rotate-12" />
          Authorized Test Center
        </div>
      </div>

     {/* ----------- navbar   ---------- */}
<div className={`shadow hidden md:block transition-all duration-800 ease-out transform ${
  isNavVisible 
    ? 'opacity-100 translate-y-0' 
    : 'opacity-0 translate-y-4'
}`}>
  <div className="flex justify-between items-center w-full max-w-[1400px] mx-auto px-6 py-5">
    {/* Left Side */}
    <div className="flex justify-center items-center gap-8">
      <img
        src={logo}
        alt="logo"
        className={`w-[60%] lg:w-[20%] xl:w-[20%] 2xl:w-[20%] 2xl:max-w-[300px] transition-all duration-500 ease-out transform hover:scale-105 ${
          isLogoVisible 
            ? 'opacity-100 scale-100' 
            : 'opacity-0 scale-95'
        }`}
      />
      <nav>
        <ul className="flex items-center be-vietnam">
          {[
            { to: "/", text: "Home" },
            { to: "/buy-pte-voucher", text: "Vouchers Store" },
            { to: "/buy-it-vouchers", text: "Buy IT Vouchers" },
            { text: "Scored Practice Mock Test", onClick: scrollToMockTest }
          ].map((item, index) => (
            <li key={index} className="animate-slide-left" style={{ animationDelay: `${index * 0.1}s` }}>
              {item.onClick ? (
            <button
                  onClick={item.onClick}
                  className="px-4 py-2 text-base lg:text-lg xl:text-lg 2xl:text-sm hover:text-primary transition-all duration-300 transform hover:scale-105 relative group"
            >
                  {item.text}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
              ) : (
                <NavLink 
                  className="px-4 py-2 text-base lg:text-lg xl:text-lg 2xl:text-sm hover:text-primary transition-all duration-300 transform hover:scale-105 relative group" 
                  to={item.to}
                >
                  {item.text}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </NavLink>
              )}
          </li>
          ))}
          <li
            className={`px-4 py-2 flex items-center gap-2 relative text-base lg:text-lg xl:text-lg 2xl:text-sm animate-slide-left transition-all duration-300 transform hover:scale-105 group`}
            style={{ animationDelay: '0.4s' }}
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            More
            <IoIosArrowDown className={`transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            {showDropdown && (
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 min-w-[200px] z-50 animate-slide-down border border-gray-100">
                {[
                  { to: "/about", text: "About Us" },
                  { to: "/results", text: "Our Results" },
                  { to: "/contact", text: "Contact Us" },
                  { to: "/testing-services", text: "Testing Services" }
                ].map((item, index) => (
                  <NavLink 
                    key={index}
                    to={item.to} 
                    className="block px-4 py-2 hover:bg-primary hover:text-white transition-all duration-300 transform hover:translate-x-2"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {item.text}
                </NavLink>
                ))}
              </div>
            )}
          </li>
        </ul>
      </nav>
    </div>

    {/* Right Side */}
    <div className={`ml-4 flex-shrink-0 animate-slide-right transition-all duration-600 ease-out transform ${
      isButtonVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 translate-x-4'
    }`}>
      <NavLink
        to="/buy-pte-voucher"
        className="bg-primary text-white px-6 py-2 rounded-md whitespace-nowrap text-sm lg:text-base xl:text-base hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-pulse-hover"
      >
        Buy Now
      </NavLink>
    </div>
  </div>
</div>

      {/* Mobile Header */}
      <div className={`md:hidden shadow transition-all duration-600 ease-out transform ${
        isNavVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-4'
      }`}>
        <div className="flex justify-between items-center px-4 py-4">
          <img
            src={logo}
            alt="logo"
            className={`w-32 transition-all duration-500 ease-out transform hover:scale-105 ${
              isLogoVisible 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-95'
            }`}
          />
          <button
            onClick={toggleMobileMenu}
            className="text-gray-600 hover:text-gray-800 focus:outline-none transition-all duration-300 transform hover:scale-110 hover:rotate-90"
          >
            <GiHamburgerMenu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
        isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Overlay */}
        <div 
          className={`fixed inset-0 bg-black transition-all duration-300 ${
            isMobileMenuOpen ? 'bg-opacity-50' : 'bg-opacity-0'
          }`}
          onClick={closeMobileMenu}
        ></div>
        
        {/* Sidebar */}
        <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-all duration-500 ease-out ${
          isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}>
          {/* Sidebar Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <img
              src={logo}
              alt="logo"
              className="w-32"
            />
            <button
              onClick={closeMobileMenu}
              className="text-gray-600 hover:text-gray-800 focus:outline-none"
            >
              <RxCross2 className="w-6 h-6" />
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="p-4">
            <ul className="space-y-2">
              {[
                { to: "/", text: "Home" },
                { to: "/buy-pte-voucher", text: "Vouchers Store" },
                { to: "/buy-it-vouchers", text: "Buy IT Vouchers" },
                { text: "Scored Practice Mock Test", onClick: () => { scrollToMockTest(); closeMobileMenu(); } }
              ].map((item, index) => (
                <li key={index} className="animate-slide-left" style={{ animationDelay: `${index * 0.1}s` }}>
                  {item.onClick ? (
                    <button
                      onClick={item.onClick}
                      className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-primary hover:text-white rounded-md transition-all duration-300 transform hover:translate-x-2 hover:scale-105"
                    >
                      {item.text}
                    </button>
                  ) : (
                    <NavLink 
                      to={item.to} 
                      className="block px-4 py-3 text-gray-700 hover:bg-primary hover:text-white rounded-md transition-all duration-300 transform hover:translate-x-2 hover:scale-105"
                      onClick={closeMobileMenu}
                    >
                      {item.text}
                    </NavLink>
                  )}
                </li>
              ))}
              <li className="animate-slide-left" style={{ animationDelay: '0.4s' }}>
                <button
                  onClick={toggleMobileDropdown}
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:bg-primary hover:text-white rounded-md transition-all duration-300 transform hover:translate-x-2"
                >
                  More
                  <IoIosArrowDown className={`w-4 h-4 transition-transform duration-300 ${isMobileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMobileDropdownOpen && (
                  <ul className="ml-4 mt-2 space-y-1 animate-slide-down">
                    {[
                      { to: "/about", text: "About Us" },
                      { to: "/results", text: "Our Results" },
                      { to: "/contact", text: "Contact Us" },
                      { to: "/testing-services", text: "Testing Services" }
                    ].map((item, index) => (
                      <li key={index} className="animate-slide-left" style={{ animationDelay: `${index * 0.05}s` }}>
                        <NavLink 
                          to={item.to} 
                          className="block px-4 py-2 text-gray-600 hover:bg-primary hover:text-white rounded-md transition-all duration-300 transform hover:translate-x-2"
                          onClick={closeMobileMenu}
                        >
                          {item.text}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </nav>

          {/* Sidebar Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
            <NavLink
              to="/buy-pte-voucher"
              className="block w-full bg-primary text-white text-center px-6 py-3 rounded-md hover:bg-blue-600 transition duration-300"
              onClick={closeMobileMenu}
      >
        Buy Now
      </NavLink>
    </div>
  </div>
</div>

    </div>
  );
};

export default Header;
