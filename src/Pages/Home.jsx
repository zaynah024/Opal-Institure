import React, { useState, useEffect } from "react";
import pearson from "../assets/images/home/pearson.png";
import happy from "../assets/images/home/happy.png";
import room from "../assets/images/pictures/Artboard 2.png";
import img from "../assets/images/home/o5.svg";
import img2 from "../assets/images/home/o4.svg";
import img3 from "../assets/images/home/o3.svg";

import CountUp from "react-countup";
import { InView } from "react-intersection-observer";
import arrow from "../assets/images/home/Arrow.svg";
import g from "../assets/images/home/g.png";
import auth from "../assets/images/home/auth.png";
import p1 from "../assets/images/home/p1.png";
import p2 from "../assets/images/home/p2.png";
import p3 from "../assets/images/home/p3.png";
import p4 from "../assets/images/home/p4.png";
import comptia from "../assets/images/home/comptia.png";
import h from "../assets/images/pictures/Artboard 5.png";

import onee from "../assets/images/home/1.svg";

import { MdOutlineArrowRightAlt } from "react-icons/md";
import Resultsrow from "../Components/Resultsrow";
import ContactForm from "../Components/ContactForm";
import Sliders from "../Components/Slider";
import Hero from "../Components/Hero";
import MediaGallery from "../Components/MediaGallery";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchResults } from "../Services/HomeResults";
const Home = () => {
  const { data: Results, isLoading, error } = fetchResults();

  const navigate = useNavigate();
  
  // Animation states
  const [isPracticeTestVisible, setIsPracticeTestVisible] = useState(false);
  const [isPearsonMockVisible, setIsPearsonMockVisible] = useState(false);
  const [isHeroSectionVisible, setIsHeroSectionVisible] = useState(false);
  const [isPartnerLogosVisible, setIsPartnerLogosVisible] = useState(false);
  const [isMetricsVisible, setIsMetricsVisible] = useState(false);
  const [isITVouchersVisible, setIsITVouchersVisible] = useState(false);
  const [isAboutUsVisible, setIsAboutUsVisible] = useState(false);

  const OPTIONS = { loop: true };
  const SLIDE_COUNT = 5;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

  const phoneNumber = "+923258603436";
  const message = "Hello!";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  const scrollToMockTest = () => {
    navigate("/buy-pte-voucher");
    setTimeout(() => {
      const element = document.getElementById("practicemocktests");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 1000);
  };

  // Animation effects with intersection observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('data-section');
          switch (sectionId) {
            case 'practice-test':
              setIsPracticeTestVisible(true);
              break;
            case 'pearson-mock':
              setIsPearsonMockVisible(true);
              break;
            case 'hero-section':
              setIsHeroSectionVisible(true);
              break;
            case 'partner-logos':
              setIsPartnerLogosVisible(true);
              break;
            case 'metrics':
              setIsMetricsVisible(true);
              break;
            case 'it-vouchers':
              setIsITVouchersVisible(true);
              break;
            case 'about-us':
              setIsAboutUsVisible(true);
              break;
          }
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('[data-section]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
        
        @keyframes slideInFromBottom {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in-left {
          animation: fadeInLeft 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in-right {
          animation: fadeInRight 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in-scale {
          animation: fadeInScale 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-bottom {
          animation: slideInFromBottom 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-bounce-in {
          animation: bounceIn 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float 3s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
      <Hero />

      {/* <div className="bg-blues flex  flex-col md:flex-row items-center  p-10  text-white">
        <div className="w-full flex justify-center items-center">
          <img src={happy} alt="" />
        </div>
        <div className="w-full space-y-6">
          <img src={pearson} alt="" className="w-32" />
          <p className="text-4xl font-semibold">
            Book Your Pearson PTE Exam With Us
          </p>
          <p>
            Schedule your Pearson PTE Exam with Opal Institute Now seamlessly
          </p>
          <p className="flex gap-2 items-center">
            <span className="h-2 w-2 bg-white rounded-full"></span>
            <span>Click on Book Your Exam button below</span>
          </p>
          <p className="flex gap-2 items-center">
            <span className="h-2 w-2 bg-white rounded-full"></span>
            <span>Choose your Exam Type</span>
          </p>
          <p className="flex gap-2 items-center">
            <span className="h-2 w-2 bg-white rounded-full"></span>
            <span>Fill the Information Required</span>
          </p>

          <p className="flex gap-2 items-center">
            <span className="h-2 w-2 bg-white rounded-full"></span>
            <span>Pay via credit/debit card or Bank transfer</span>
          </p>

          <p className="flex gap-2 items-center">
            <span className="h-2 w-2 bg-white rounded-full"></span>
            <span>Explore Exam Prep Materials</span>
          </p>
          <br />
          <a
            href={whatsappLink}
            className="bg-white rounded-md text-primary px-8 py-3 font-semibold"
          >
            Book Your Exam
          </a>
        </div>
      </div> */}
    <section 
      id="mocktest" 
      data-section="practice-test"
      className="w-[90%] md:w-[100%] xl:w-full mx-auto p-2" 
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.5) 30%, rgba(54, 81, 191, 0.12) 70%, rgba(54, 81, 191, 0.20) 100%)'
      }}
    >
  {/* Heading */}
  <div className="flex justify-center mb-10">
  <div className="w-[80%] 2xl:w-[50%]">
    
  <div className={`mb-5 transition-all duration-1000 ease-out transform ${
    isPracticeTestVisible 
      ? 'opacity-100 translate-y-0' 
      : 'opacity-0 translate-y-8'
  }`}>
    <p className="text-xl font-semibold lg:text-4xl lg:font-bold text-center inter mt-20 animate-fade-in-up">
      Take your preparation a step further
    </p>
    <p className="text-sm text-gray-600 text-center poppins mt-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      Experience real exam-like practice sessions that build confidence and sharpen your performance before the big day.
      </p>
  </div>
  

  {/* Practice Test Section */}
  <div className="flex flex-col md:flex-row items-center justify-between mt-10 gap-10 md:gap-20">
    {/* Text */}
    <div className={`w-full md:w-1/2 space-y-6 transition-all duration-1000 ease-out transform ${
      isPracticeTestVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 -translate-x-8'
    }`}>
      <h2 className="text-xl font-semibold lg:text-3xl lg:font-bold plus-jakarta animate-fade-in-left">
        Give <span className="text-primary">Practice Tests</span> in Real Exam Like Environment
      </h2>
      <p className="poppins text-sm text-gray-700 animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
        At Opal Institute, we offer real exam environment to our students to practice PTE Tests to gain confidence and be fully prepared for their big exam. We have very limited spots and take exam on the announced dates each month. Book your spot now with us to take your PTE Exam preparation to a step further.
      </p>
      <a
        href={whatsappLink}
        className="inline-block px-12 py-3 bg-primary rounded-lg text-white text-sm font-semibold inter hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-fade-in-left"
        style={{ animationDelay: '0.4s' }}
      >
        Reserve your Spot Now
      </a>
    </div>

    {/* Image */}
    <div className={`w-full md:w-[350px] flex justify-center md:justify-end transition-all duration-1000 ease-out transform ${
      isPracticeTestVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 translate-x-8'
    }`}>
      <img
        src={room}
        alt="PTE Exam Room"
        className="w-[350px] h-[250px] object-cover shadow-lg rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in-right"
        style={{ animationDelay: '0.3s' }}
      />
    </div>
  </div>
  </div>
  </div>

  
</section>

<section 
  id="mocktest" 
  data-section="pearson-mock"
  className="w-[90%] md:w-[100%]  xl:w-full mx-auto p-2" 
  style={{
    background: 'linear-gradient(135deg, rgba(54, 81, 191, 0.20) 0%, rgba(54, 81, 191, 0.12) 30%, rgba(54, 81, 191, 0.05) 60%, transparent 100%)'
  }}
>
  
  {/* Pearson Mock Test Section */}
  <div className="flex justify-center">
  <div className="w-[80%] 2xl:w-[50%]">
  <div className="flex flex-col md:flex-row items-center pb-20 gap-10 mt-16">
    {/* Image */}
    <div className={`w-full md:w-1/2 flex justify-center md:justify-start transition-all duration-1000 ease-out transform ${
      isPearsonMockVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 -translate-x-8'
    }`}>
      <img 
        src={img} 
        alt="Pearson Mock Test" 
        className="w-full md:w-[400px] transition-all duration-300 hover:scale-105 hover:rotate-2 animate-fade-in-left" 
        style={{ animationDelay: '0.2s' }}
      />
    </div>

    {/* Text */}
    <div className={`w-full md:w-1/2 space-y-6 transition-all duration-1000 ease-out transform ${
      isPearsonMockVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 translate-x-8'
    }`}>
      <h2 className="text-xl font-semibold lg:text-3xl lg:font-bold plus-jakarta animate-fade-in-right">
        Get <span className="text-primary">Pearson Scored Practice Mock Tests</span> From Us to Step Up Your Prep
      </h2>
      <p className="poppins text-sm text-gray-700 animate-fade-in-right" style={{ animationDelay: '0.2s' }}>
        At Opal Institute, we offer practice mock tests as well as PTE and APEUni portals access to our students so they can prepare for their big day and be a step ahead in their exam preparation.
      </p>
      <button
        onClick={scrollToMockTest}
        className="inline-block px-12 py-3 bg-primary rounded-lg text-white text-sm font-semibold inter hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-fade-in-right"
        style={{ animationDelay: '0.4s' }}
      >
        Buy Practice Mock Tests
      </button>
    </div>
  </div>
  </div>
  </div>
</section>


      <div className=" ">
      <div className="relative">
  <div className="min-h-screen bg-white flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
     
        <div 
          data-section="hero-section"
          className="flex flex-col lg:flex-row items-center lg:items-start justify-between relative z-10 -mt-20 lg:-mt-40 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className={`flex-1 text-center lg:text-left mb-10 lg:mb-0 transition-all duration-1000 ease-out transform ${
            isHeroSectionVisible 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 -translate-x-8'
          }`}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#3651BF] leading-tight animate-fade-in-left">
              Opal Institute
              <br />
              <span className="text-gray-800">Pearson VUE Test Center</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
              Are you ready to take the next step towards your future? Pearson Testing Service Center is your trusted partner on the journey to success. Whether you are striving for academic excellence, professional growth, or personal development, we've got you covered.
            </p>
            <div className="mt-8 animate-fade-in-left" style={{ animationDelay: '0.4s' }}>
              <a
                href="/about"
                className="inline-flex items-center justify-center px-10 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-[#3651BF] hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                About Us
              </a>
            </div>
          </div>
          <div
  className={`flex-shrink-0 flex flex-row sm:flex-row items-center 
              gap-x-4 sm:space-x-8 mt-10 lg:mt-0 lg:ml-10 
              transition-all duration-1000 ease-out transform ${
    isHeroSectionVisible 
      ? 'opacity-100 translate-x-0' 
      : 'opacity-0 translate-x-8'
  }`}
>
<div className="bg-white rounded-xl p-4 sm:p-8 w-40 h-48 sm:w-72 sm:h-80 flex flex-col items-center justify-center text-center shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in-scale">
              <img
                src={img3}
                alt="Pearson VUE Logo"
                className="h-28 w-28 sm:h-56 sm:w-56 object-contain transition-all duration-300 hover:scale-110"
              />
             
            </div>

            {/* Opal card with buttons stacked below it */}
            <div className="flex flex-col items-center">
              <div className="bg-white rounded-xl p-4 sm:p-8 w-40 h-48 sm:w-72 sm:h-80 flex flex-col items-center justify-center text-center card-shadow shadow-md relative sm:transform sm:-translate-y-20">
                <img
                  src={img2}
                  alt="Opal Institute Logo"
                  className="h-28 w-28 sm:h-56 sm:w-56 object-contain"
                />
              </div>

              {/* Buttons container placed under the Opal card */}
              <div className="hidden sm:flex bg-white rounded-xl p-4 w-72 h-20 flex-col items-center justify-center text-center card-shadow shadow-md -mt-10 sm:-translate-y-5">
                <div className="flex mt-2 space-x-2">
                  <a
                    href="/buy-pte-voucher"
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg text-white bg-[#3651BF] hover:bg-blue-600 transition-colors"
                  >
                    Buy Vouchers
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Contact Us
                  </a>
                </div>

               
              </div>
               {/* Arrow image placed under the buttons */}
                <div className="hidden sm:block mt-4 w-20 h-auto animate-float">
                  <img
                    src={arrow}
                    alt="Arrow Placeholder"
                    className="w-full h-auto object-contain transition-all duration-300 hover:scale-110"
                  />
                </div>
            </div>

          </div>
          {/* Mobile-only buttons under both cards */}
          <div className="w-full flex sm:hidden justify-center mt-4">
            <div className="flex space-x-2">
              <a
                href="/buy-pte-voucher"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg text-white bg-[#3651BF] hover:bg-blue-600 transition-colors"
              >
                Buy Vouchers
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        
      </div>
      
    </div>
  
  {/* Partner logos positioned along the diagonal curve */}
  <div 
    data-section="partner-logos"
    className={`w-[90%] md:w-[80%] lg:w-[75%] xl:w-[83%] bg-gray-50 relative md:absolute rounded-md md:left-[10%] lg:left-[12.5%] xl:left-[8%] 2xl:left-[8%] mt-10 md:bottom-8 lg:bottom-6 xl:-bottom-8 2xl:bottom-20 grid grid-cols-3 md:grid-cols-5 gap-4 shadow-md mx-auto py-4 px-2 transition-all duration-1000 ease-out transform ${
      isPartnerLogosVisible 
        ? 'opacity-100 translate-y-0' 
        : 'opacity-0 translate-y-8'
    }`}
  >
    {[p1, p4, p2, p3, comptia].map((val, i) => (
      <div key={i} className="flex justify-center items-center animate-fade-in-scale" style={{ animationDelay: `${i * 0.1}s` }}>
        <img 
          src={val} 
          alt="" 
          className="w-[100px] md:w-[120px] lg:w-[130px] xl:w-[140px] object-contain transition-all duration-300 hover:scale-110 hover:rotate-2" 
        />
      </div>
    ))}
  </div>
</div>
        <div className="bg-[#3651BF0D]">
          <div className="md:w-[80%]  mt-10   py-20 mx-auto">
            <div className="">
              <Resultsrow />
            </div>
            <div className="flex justify-center items-center w-full mt-10">
              <NavLink
                // to="/results"

                to={{
                  pathname: "/results",
                }}
                state={{ object: Results?.data[0] }} // Pass the full object here
                className="px-8 py-2 bg-primary text-white rounded-md 2xl:text-xl hover:bg-blue-600 transition-colors"
              >
                View More
              </NavLink>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-center bg-white p-4 mt-10">
      <div 
  data-section="metrics"
  className={`w-full max-w-6xl mx-auto bg-[#3651BF] text-white rounded-3xl shadow-2xl p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8 transition-all duration-1000 ease-out transform ${
    isMetricsVisible 
      ? 'opacity-100 translate-y-0' 
      : 'opacity-0 translate-y-8'
  }`}
>
  {/* Left Section */}
  <div className="flex-1 text-center md:text-left animate-fade-in-left">
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-2 leading-tight">
      Take a look at our numbers
    </h2>
    <p className="text-base md:text-lg opacity-80" style={{ animationDelay: '0.2s' }}>
      Proven outcomes that speak for themselves.
    </p>
  </div>

  {/* Separator for smaller screens */}
  <hr className="w-full md:hidden border-t border-white opacity-20 my-6" />

  {/* Right Section - Metrics */}
  <div className="flex-1 grid grid-cols-3 gap-4 md:gap-8 lg:gap-12 w-full">
    
    {/* Metric 1 */}
    <div className="text-center animate-bounce-in" style={{ animationDelay: '0.3s' }}>
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-1 transition-all duration-300 hover:scale-110">
        <InView triggerOnce>
          {({ inView, ref }) => (
            <span ref={ref}>
              {inView ? <CountUp start={0} end={99} duration={2} suffix="%" /> : "0%"}
            </span>
          )}
        </InView>
      </h3>
      <p className="text-sm md:text-base opacity-80">Student satisfaction</p>
    </div>

    {/* Metric 2 */}
    <div className="text-center animate-bounce-in" style={{ animationDelay: '0.4s' }}>
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-1 transition-all duration-300 hover:scale-110">
        <InView triggerOnce>
          {({ inView, ref }) => (
            <span ref={ref}>
              {inView ? <CountUp start={0} end={1000} duration={3} suffix="+" /> : "0+"}
            </span>
          )}
        </InView>
      </h3>
      <p className="text-sm md:text-base opacity-80">Successful Students</p>
    </div>

    {/* Metric 3 */}
    <div className="text-center animate-bounce-in" style={{ animationDelay: '0.5s' }}>
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-1 transition-all duration-300 hover:scale-110">
        <InView triggerOnce>
          {({ inView, ref }) => (
            <span ref={ref}>
              {inView ? <CountUp start={0} end={60} duration={2.5} suffix="+" /> : "0+"}
            </span>
          )}
        </InView>
      </h3>
      <p className="text-sm md:text-base opacity-80">Average Score</p>
    </div>

  </div>
</div>
</div>
        
        <div 
          data-section="it-vouchers"
          className={`w-[90%] md:w-[70%] 2xl:w-[60%] mx-auto py-10 transition-all duration-1000 ease-out transform ${
            isITVouchersVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className=" flex flex-col md:flex-row items-center gap-10">
            <div className="w-full space-y-6 animate-fade-in-left">
              <div className="text-xl  lg:text-3xl lg:font-bold 2xl:text-6xl 2xl:text-bold md:text-4xl font-semibold">
                <p className="plus-jakarta">
                  Buy <span className="text-primary">IT EXAM VOUCHERS</span>
                  &nbsp; From Us 
                </p>
              </div>
              <div className=" space-y-6">
                <p className="plus-jakarta text-xs lg:text-sm 2xl:text-xl" style={{ animationDelay: '0.2s' }}>
                  At Opal Institute, we offer Authentic IT Exam Vouchers from a
                  Number of Different Vendors at Discounted Prices. Order your
                  required Exam Voucher Now.
                </p>
                <br />
                <NavLink
                  to="/buy-it-vouchers"
                  className="px-12 py-3 bg-primary rounded-3xl text-white 2xl:text-xl hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  style={{ animationDelay: '0.4s' }}
                >
                  Buy IT Vouchers
                </NavLink>
              </div>
            </div>
            <div className="2xl:w-2/3 animate-fade-in-right" style={{ animationDelay: '0.3s' }}>
<img
  src={onee}
  alt=""
  className="w-40 h-40 sm:w-auto sm:h-auto object-contain transition-all duration-300 hover:scale-105 hover:rotate-2"
/>
            </div>
          </div>
        </div>
        <div 
          data-section="about-us"
          className={`w-[90%] md:w-[80%] mx-auto transition-all duration-1000 ease-out transform ${
            isAboutUsVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xl  lg:font-semibold lg:text-3xl 2xl:text-5xl font-serif be-vietnam font-semibold animate-fade-in-up">
            About Us
          </p>
          <p className="mt-2 be-vietnam text-s lg:text-s 2xl:text-lg text-gray-500 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Founded in 2021 with the aim to help thousands of students
            achieve their goals.
          </p>
          {/* <div className="flex  md:w-[80%] mx-auto flex-col md:flex-row  gap-10 md:gap-0 mt-10 rounded-4xl">
            <div className="   ">
              <div className=" h-[500px] w-[400px] overflow-hidden">
                <img
                  src={h}
                  alt=""
                  className="  w-full h-full  object-contain"
                />
              </div>
            </div>
            <div className="  space-y-6 p-10 bg-[#F6982817] flex flex-col  justify-center">
              <p className="text-4xl font-bold">Discover our History</p>
              <p>
                Opal Institute was founded in 2003 with the aim to help
                thousands of students achieve their goals. We have expanded our
                operations and work globally in multiple countries. Opal
                Institute was founded in 2003 with the aim to help thousands of
                students achieve their goals. We have expanded our operations
                and work globally in multiple countries.
                <br />
                <br /> Opal Institute was founded in 2003 with the aim to help
                thousands of students achieve their goals. We have expanded our
                operations and work globally in multiple countries.
              </p>
              <div className="">
                <NavLink
                  to="/about"
                  className="bg-primary text-white  px-8 py-3 rounded-md"
                >
                  Explore more
                </NavLink>
              </div>
            </div>
          </div> */}

          <div className="flex flex-col md:flex-row md:h-[600px] w-full md:w-[90%] 2xl:h-[800px]  mx-auto mt-10 rounded-4xl overflow-hidden shadow-lg">
            {/* Image Section */}
            <div className="w-full md:w-1/2 h-[300px] md:h-full animate-fade-in-left" style={{ animationDelay: '0.3s' }}>
              <img
                src={h}
                alt="Pearson VUE"
                className="w-full h-full object-cover transition-all duration-300 hover:scale-105"
              />
            </div>

            {/* Text Section */}
<div className="w-full md:w-1/2 bg-gray-100 p-4 sm:p-6 md:p-10 flex flex-col justify-between animate-fade-in-right" style={{ animationDelay: '0.4s' }}>
  <h2 className="text-lg sm:text-xl md:text-4xl 2xl:text-3xl font-bold mb-4 md:-mb-10 mt-0 md:mt-10 plus-jakarta">
    About Us
  </h2>
  <p className="text-xs sm:text-sm md:text-base 2xl:text-2xl text-gray-600 leading-relaxed mb-6 md:mb-0">
    Opal Institute was founded in 2003 with the aim to help thousands of students achieve their goals. 
    We have expanded our operations and work globally in multiple countries. 
    <br />
    <br />
    Over the years, our dedication to excellence has been recognized with numerous prestigious awards from PTE, affirming our position as one of the top institutes in the industry. 
    Join us and take the first step toward your success in the PTE exam!
  </p>
  <div>
    <NavLink
      to="/about"
      className="bg-primary text-sm sm:text-base 2xl:text-xl text-white px-5 sm:px-8 py-2 sm:py-3 rounded-md text-center inline-block hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
    >
      Explore more
    </NavLink>
  </div>
</div>
</div>



          <div className="py-10">
            <MediaGallery />
          </div>
          <div className="py-10">
            <Sliders />
          </div>
          
          <ContactForm />
        </div>

      </div>  
      
    </>

  );

};


export default Home;
