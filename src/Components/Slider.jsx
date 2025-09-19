import React from "react";
import Slider from "react-slick";
import { MdKeyboardArrowLeft ,MdKeyboardArrowRight  } from "react-icons/md";
import { CertificationImages } from "../Services/Certificationsimages";

const CustomPrevArrow = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="!w-12 !h-12 !rounded-full !bg-blue-800 !text-white 
                 transition-all duration-300 !flex !items-center !justify-center !z-50 
                 absolute -left-12 top-1/2 transform -translate-y-1/2 hover:scale-105 active:scale-95"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
  );
};

const CustomNextArrow = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="!w-12 !h-12 !rounded-full !bg-blue-800 !text-white 
                 transition-all duration-300 !flex !items-center !justify-center !z-50 
                 absolute -right-12 top-1/2 transform -translate-y-1/2 hover:scale-105 active:scale-95"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
};


// const CustomNextArrow = (props) => {
//   const { className, onClick } = props;
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="!w-12 !h-12  !rounded-full  !text-primary hover:!bg-primary hover:!text-white transition-all duration-300 !flex !items-center !justify-center !z-50 absolute -right-6 top-1/2 transform -translate-y-1/2"
//     >
//       <MdKeyboardArrowRight  className="!w-6 !h-6" />
//     </button>
//   );
// };

const Sliders = () => {
  const { data: CertificationImagesData, isLoading, isError } = CertificationImages();

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: true,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div>
      <div className="text-xl font-semibold lg:text-3xl lg:font-bold poppins my-5 lg:my-10 text-center">
        CERTIFICATIONS & AWARDS
        <p className="text-sm md:text-base font-normal mt-2 text-gray-600">
Celebrating excellence — see the certifications and awards our students and institute have earned.        </p>
      </div>
      <div className="w-[80%] mx-auto relative">
        <Slider {...settings}>
          {CertificationImagesData?.data?.map((val, i) => (
            <div key={i}>
              <div className=" p-2 py-4 rounded-md shadow-lg">
                <img
                  src={val.image}
                  alt=""
                  className="mx-auto rounded-md border h-80 object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Sliders;
