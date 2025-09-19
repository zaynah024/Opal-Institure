import React, { useState, useEffect } from "react";
import hero from "../assets/images/home/Placeholder.png";
import h1 from "../assets/images/home/h1.png";
import {
  IoIosCheckmark,
  IoMdArrowDropleft,
  IoMdArrowDropright,
} from "react-icons/io";
import { MdOutlineArrowOutward } from "react-icons/md";
import { NavLink ,useNavigate} from "react-router-dom";
import Slider from "react-slick";

import { useHomeTopImages } from "../Services/HomeImages";

const Hero = () => {
  const navigate = useNavigate();
  
  // Animation states
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const [isFeaturesVisible, setIsFeaturesVisible] = useState(false);
  const [isCardsVisible, setIsCardsVisible] = useState(false);
  const data = [
    {
      title: "Testing Services",
      des: "Comprehensive preparation for all  English proficiency exams under one roof.",
      link: "/testing-services",
    },
    {
      title: "Buy PTE Vouchers",
      des: "Save more on your test fees with authentic PTE vouchers, available instantly.",
      link: "/buy-pte-voucher",
    },
    {
      title: "Practice Mock Tests",
      des: "Sharpen your skills with full-length mock tests designed to mirror the actual exam.",
      link: "#mocktest",
    },
    {
      title: "IT Vouchers",
      des: "Save on globally recognized IT exams with our official vouchers.",
      link: "/buy-it-vouchers",
    },
  ];
  // var settings = {
  //   dots: true,
  //   infinite: false,
  //   speed: 500,
  //   slidesToShow: 1,
  //   slidesToScroll: 1,
  //   initialSlide: 0,
  //   arrows: true,
  //   nextArrow: <IoMdArrowDropright className="text-gray-800 " />,
  //   prevArrow: <IoMdArrowDropleft />,
  //   responsive: [
  //     {
  //       breakpoint: 1024,
  //       settings: {
  //         slidesToShow: 1,
  //         slidesToScroll: 1,
  //         infinite: true,
  //         dots: true,
  //       },
  //     },
  //     {
  //       breakpoint: 600,
  //       settings: {
  //         slidesToShow: 1,
  //         slidesToScroll: 1,
  //         initialSlide: 1,
  //       },
  //     },
  //     {
  //       breakpoint: 480,
  //       settings: {
  //         slidesToShow: 1,
  //         slidesToScroll: 1,
  //       },
  //     },
  //   ],
  // };

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 1, // default everywhere
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <IoMdArrowDropright className="text-gray-800 " />,
    prevArrow: <IoMdArrowDropleft />,
    responsive: [
      {
        breakpoint: 1280, // <1280px
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 1024, // <1024px
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 600, // <600px
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480, // <480px
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  
  const scrollToMockTest = () => {
    navigate("/buy-pte-voucher");
    setTimeout(() => {
      const element = document.getElementById("practicemocktests");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 1000);
  };

  const transformedData = data.map((item) =>
    item.link === "#mocktest"
      ? { ...item, link: scrollToMockTest }
      : item
  );

  console.log("transformedData", transformedData)

  const { data: ImagesData, isLoading, error } = useHomeTopImages();

  // Animation effects
  useEffect(() => {
    const timer1 = setTimeout(() => setIsTitleVisible(true), 300);
    const timer2 = setTimeout(() => setIsDescriptionVisible(true), 600);
    const timer3 = setTimeout(() => setIsFeaturesVisible(true), 900);
    const timer4 = setTimeout(() => setIsCardsVisible(true), 1200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  console.log(ImagesData)

  return (
    <div>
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
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-slide-in-left {
          animation: slideInFromLeft 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
      <div className="w-[90%] md:w-[80%] mx-auto ">
        <div className="flex flex-col md:flex-row be-vietnam  ">
          <div className="w-full lg:w-[65%] xl:w-[70%] hero-slider animate-slide-in-left">
            <Slider {...settings}>
              {/* {[hero, hero, hero].map((val, i) => {
                return (
                  <div key={i} className="    ">
                    <img src={val} alt="" className="   w-full  " />
                  </div>
                );
              })} */}
              {ImagesData &&
                ImagesData.map((val, i) => {
                  return (
                    <div key={i} className="    ">
                      <img src={val.image_url} alt="" className="w-full" />
                    </div>
                  );
                })}
            </Slider>
            {/* <img src={hero} alt="" /> */}
          </div>
          <div className="w-full lg:w-[35%] xl:w-[30%] md:pt-20">
          <div
  className="space-y-4 sm:space-y-6 lg:space-y-10 border p-6 sm:p-8 bg-slate-100 py-8 sm:py-10 relative 
  lg:right-44 xl:right-52 lg:w-[500px] xl:w-[600px] 2xl:w-[800px]
  bg-white/50 backdrop-blur-sm backdrop-saturate-50 rounded shadow-md mt-10 sm:mt-16 mx-auto"
>
  <p
    style={{ fontFamily: '"Playfair Display", serif' }}
    className={`text-lg sm:text-xl lg:text-2xl xl:text-5xl font-bold text-[#313131] lg:font-semibold 
    leading-snug sm:leading-tight lg:leading-[4rem] xl:leading-[5rem] transition-all duration-1000 ease-out transform text-center lg:text-left
      ${isTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
  >
    Top Pearson Testing Center in Pakistan
  </p>

  <p
    className={`text-gray-600 text-sm sm:text-base lg:text-lg 2xl:text-xl transition-all duration-1000 ease-out transform delay-300 text-center lg:text-left
      ${isDescriptionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
  >
    Unlock Your Career Potential with the help of our Pearson Testing Services
  </p>
</div>

            <div className={`grid grid-cols-2 gap-5 mt-8 md:m-4 md:mt-14 transition-all duration-1000 ease-out transform ${
              isFeaturesVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              <div className="flex gap-2 items-center text-sm whitespace-nowrap animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <span className="p-1 text-white rounded-full bg-primary text-lg transition-all duration-500 hover:scale-110">
                  <IoIosCheckmark />
                </span>
                <span>PTE Vouchers</span>
              </div>

              <div className="flex gap-2 items-center text-sm whitespace-nowrap animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <span className="p-1 text-white rounded-full bg-primary text-lg transition-all duration-500 hover:scale-110">
                  <IoIosCheckmark />
                </span>
                <span>IT Vouchers</span>
              </div>

              <div className="flex gap-2 items-center text-sm whitespace-nowrap animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <span className="p-1 text-white rounded-full bg-primary text-lg transition-all duration-500 hover:scale-110">
                  <IoIosCheckmark />
                </span>
                <span>Testing Services</span>
              </div>

              <div className="flex gap-2 items-center text-sm whitespace-nowrap animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <span className="p-1 text-white rounded-full bg-primary text-lg transition-all duration-500 hover:scale-110">
                  <IoIosCheckmark />
                </span>
                <span>Scored Practice Mock Tests</span>
              </div>
            </div>

          </div>
        </div>
        <div className="relative w-full">
          <img
            src={h1}
            alt=""
            className="absolute h-20 top-10  hidden md:block -right-20"
          />
          <div className={`flex flex-col md:flex-row py-10 md:py-20 gap-5 transition-all duration-1000 ease-out transform ${
            isCardsVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}>
            {transformedData.map((val, i) => {
              const isFunctionLink = typeof val.link === "function";

              const content = (
                <div className="bg-[#F7F7F880] py-8 px-6 shadow-md hover:border hover:shadow-lg duration-300 rounded-lg transition-all transform hover:scale-105 hover:-translate-y-2 group">
                  <p className="text-2xl font-semibold mb-4 transition-colors duration-300 group-hover:text-primary">{val.title}</p>
                  <p className="text-sm text-[#909090] transition-colors duration-300 group-hover:text-gray-700">{val.des}</p>
                  <div className="flex justify-end">
                    <button className="bg-slate-100 rounded-md p-2 mt-4 transition-all duration-300 group-hover:bg-primary group-hover:text-white transform group-hover:rotate-45">
                      <MdOutlineArrowOutward />
                    </button>
                  </div>
                </div>
              );

              return isFunctionLink ? (
                <div key={i} onClick={val.link} className="cursor-pointer" style={{ animationDelay: `${i * 0.1}s` }}>
                  {content}
                </div>
              ) : (
                <NavLink to={val.link} key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                  {content}
                </NavLink>
              );
            })}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
