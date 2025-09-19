import React, { useState } from "react";
import { FaCheck, FaMinus, FaPlus } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";

import valid from "../assets/images/buypte/valid.png";
import Loader from "../Components/Loader";

import { ApeUniVoucher } from "../Services/Ape_uni_practice_voucher";

import { Alfa_PTE_Portal_Access } from "../Services/Get_Alfa_PTE_Portal_Access";

import { Pearson_Pte_voucher } from "../Services/Pearson_pte_voucher";

import { Score_Practice_Mock_Test } from "../Services/Score_Practice_Mock_Test";
import { Products } from "../Services/Products";

import { Our_Deals } from "../Services/Our_Deals";
import image from "../assets/images/Image.png";
import Hero from "../Components/BuyPteVoucherHero";
import BuyVoucher from "./BuyVoucher";
import BuyVouchers from "./BuyVouchers";

const ButPtevoucher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showDealsMobile, setShowDealsMobile] = useState(false);

  const { data: Product, isLoading: productsLoading } = Products();
  console.log("Products", Product);
  // const getCategoriesToDisplay = () => {
  //   if (!Product?.data) return [];
    
  //   if (selectedCategory === "all") {
  //     return Product.data;
  //   }
    
  //   return Product.data.filter(categoryData => 
  //     categoryData.category.id === selectedCategory
  //   );
  // };

  // const categoriesToDisplay = getCategoriesToDisplay();

  // const { data: ApeVoucher, isLoading, isError } = ApeUniVoucher();

  const {
    data: Alfa_PTE_Portal,
    isLoading: Portal_loading,
    isError: portal_error,
  } = Alfa_PTE_Portal_Access();

  // const {
  //   data: Buy_Peasrson_Pte_Voucher,
  //   isLoading: Buy_Peasrson_Pte_Voucher_loading,
  //   isError: Buy_Peasrson_Pte_Voucher_error,
  // } = Pearson_Pte_voucher();

  const {
    data: Pearson_Scored_Practice_Mock,
    isLoading: Pearson_Scored_Practice_Mock_loading,
    isError: Pearson_Scored_Practice_Mock_error,
  } = Score_Practice_Mock_Test();
  console.log(" Pearson_Scored_Practice_Mock", Pearson_Scored_Practice_Mock);
  const {
    data: Deals,
    isLoading: Deals_loading,
    isError: Deals_error,
  } = Our_Deals();
  const filteredDeals = Deals?.slice(3);

  console.log("filteredDeals", filteredDeals);

  // const fullRows = Math.floor(mockTests.length / 3);
  // const remainder = Pearson_Scored_Practice_Mock?.data?.length % 3;
  // const lastRowItems =
  //   remainder === 0
  //     ? []
  //     : Pearson_Scored_Practice_Mock?.data?.slice(-remainder);
  // const otherItems =
  //   remainder === 0
  //     ? Pearson_Scored_Practice_Mock?.data
  //     : Pearson_Scored_Practice_Mock?.data.slice(0, -remainder);

  function splitFeatures(text = "") {
    const result = [];
    let current = "";
    let insideParentheses = false;

    for (let char of text) {
      if (char === "(") insideParentheses = true;
      if (char === ")") insideParentheses = false;

      // If we hit a comma or newline AND we're not inside parentheses, split
      if ((char === "," || char === "\n") && !insideParentheses) {
        if (current.trim()) result.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }

    if (current.trim()) result.push(current.trim());
    return result;
  }


  return (
    <>
      {
        // isLoading &&
        Portal_loading &&
        // Buy_Peasrson_Pte_Voucher_loading &&
        Pearson_Scored_Practice_Mock_loading &&
        Deals_loading ? (
          <Loader />
        ) : (
          <>
            <Hero />
            <div className="flex justify-center">
            <div className="w-[90%] 2xl:w-[80%] poppins mx-auto py-10 mt-10 sm:mt-20 xl:mt-20 shadow-[0px_2px_15px_0px_rgba(25,33,61,0.1)] rounded-3xl">

              <p className="text-center mb-2 inter text-2xl lg:text-4xl font-semibold">
                 Our Deals
              </p>

              <p className="text-s text-[#59595A] be-vietnam text-center px-4 sm:px-0">
  Unlock amazing savings on our voucher deals! Don’t miss the chance to shop smart and save more.
</p>


              {/* <div className="w-[80%] poppins   mx-auto py-14 mt-10">    */}
              <div className="mx-auto my-10 ">
                {/* Deals Section */}
                {/* Mobile toggle */}
                <div className="px-6 sm:px-14 2xl:px-44 sm:hidden mb-4">
                  <button
                    onClick={() => setShowDealsMobile((v) => !v)}
                    className="w-full text-center text-sm font-medium px-6 py-3 rounded-xl border border-[#D9DBE9] bg-white shadow hover:bg-[#2f3aa0] hover:text-white transition-all"
                  >
                    {showDealsMobile ? "Hide deals" : "Show deals"}
                  </button>
                </div>

                <div className={`${showDealsMobile ? "block" : "hidden"} sm:block`}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 px-6 sm:px-14 2xl:px-44 mt-2 sm:mt-4">
                  {Deals?.slice(0, 4).map((deal, index) => (
                    <div
                      key={deal.id}
                      className={`group flex flex-col justify-between rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#ECECEC] bg-${
                        index % 2 === 0 ? "white shadow" : "[#EFF2FF]"
                      } min-h-[440px] sm:min-h-[520px] overflow-hidden transition duration-300 ease-out hover:shadow-xl hover:-translate-y-1`}
                    >
                      {/* Header Section */}
                      <div className="mb-3">
                        {/* <div className="min-h-[7rem] flex items-center"> */}
                          <p className="text-lg sm:text-xl md:text-2xl text-[#170F49] font-semibold leading-tight">
                            {deal.name}
                          </p>
                        {/* </div> */}
                        {/* <p className="text-sm text-gray-500 mt-1">
                          Order Now & Save Big
                        </p> */}
                      </div>

                      {/* Price Section */}
                      <div className="mb-4 mt-2">
                        <div className="flex flex-col items-start gap-x-2 gap-y-2">
                          <p className="text-2xl sm:text-2xl text-[#170F49] font-semibold mb-2 ">
                            Rs. {Math.floor(deal.price)}/-
                          </p>
                          <p className="text-xs sm:text-sm text-[#3651BF] bg-[#F1F0FB] font-medium rounded-lg px-2 py-1 mb-6 ">
                            Save Rs. {Math.floor(deal.save_rs)}
                          </p>
                        </div>
                      </div>

                      {/* Button Section */}
                      <div className="mb-6">
                        <NavLink
                          to={`/checkout-PTE/`}
                          state={{ object1: deal, path: "deals-payment/" }}
                         
                          className={`${index % 2 === 0 
                            ? "text-[#170F49] bg-white shadow-[inset_0px_4px_6px_rgba(255,255,255,0.4),inset_0px_-2px_2px_rgba(27,35,85,0.07),0px_3px_6px_rgba(7,0,110,0.03)]" 
                            : "text-white bg-gradient-to-b from-[#8C82FF] to-[#3651BF] shadow-[inset_0px_3px_4px_rgba(223,239,255,0.1),inset_0px_1px_1px_rgba(255,255,255,0.1),inset_0px_-2px_2px_rgba(0,66,137,0.15),0px_2px_5px_rgba(74,58,175,0.25)]"
                          }
                            border border-[#D9DBE9]  hover:bg-[#2f3aa0] hover:text-white w-full text-center  text-sm font-medium px-6 py-3 rounded-xl inline-block transition-all`
                          }
                           >
                          Order Now
                        </NavLink>
                      </div>

                      <hr className="mb-6 border-[1.3px] border-[#F1F2F9] -mx-6" />

                      {/* Features Section */}
                      <p className="font-semibold text-[#170F49] text-base sm:text-lg mb-2 sm:mb-4 ">
                        Includes:
                        </p>
                        <p className="text-[#6F6C8F] font-normal text-xs sm:text-sm">
                        This deal includes following
                        </p>
                      <div className="flex-grow max-h-[160px] sm:max-h-[180px] overflow-y-auto mt-2">
                        
                        <ul className="text-sm sm:text-base text-gray-700 space-y-2 mb-4 sm:mb-6">
                          {splitFeatures(deal.key_features).map(
                            (feature, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-1"
                              >
                                <FaCheckCircle className="text-[#3651BF] mt-0.5 sm:mt-1 flex-shrink-0" />
                                <span>{feature.trim()}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      {/* Logos Section */}
<div className="flex gap-2 flex-wrap mt-auto">
  {[
    deal.image_1,
    deal.image_2,
    deal.image_3,
    deal.image_4,
  ]
    .filter(Boolean)
    .map((img, index) => (
      <div
        key={index}
        className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 2xl:w-20 2xl:h-20 flex items-center justify-center rounded bg-white overflow-hidden"
      >
        <img
          src={img}
          alt={`deal-image-${index}`}
          className="w-full h-full object-contain"
        />
      </div>
    ))}
                  </div>
                </div>
                  ))}
                </div>
                </div>

                {/* Filter Cards Section */}
                {/* <div className="mt-10"> */}
               
                {/* </div> */}
              </div>
            </div>
            </div>
            {/* </div> */}

      {/* ------------------------practice mock tests------------------ */}
    
      {/* ------------------------practice mock tests------------------ */}
      <div
  id="practicemocktests"
  className=" px-2 mt-10"
>
  {/* Display Categories and Vouchers */}
  

  {/* Categories displayed as product cards */}
<div className="w-[85%] 2xl:w-[80%] mx-auto">
  <h1 className="text-lg sm:text-xl lg:text-4xl text-[#0F172A] inter font-semibold lg:font-bold text-center mb-2 mt-20">
    PTE Vouchers
  </h1>
  <p className="text-[#59595A] text-sm sm:text-base be-vietnam mb-6 text-center">
    Get access to official PTE test vouchers and practice materials from top providers.
  </p>

  <div className="w-[100%] mx-auto mt-8">
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 py-4">
      {Product?.data?.map((categoryData, categoryIndex) => (
        <div
          key={categoryData.category.id}
          className="group bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_0_8px_rgba(59,130,246,0.12)] hover:shadow-xl hover:-translate-y-1 transition duration-300 ease-out overflow-hidden flex flex-col"
        >
          {/* Category Image */}
          <div className="p-3 sm:p-5 pb-0">
            <img
              src={categoryData?.category.image}
              alt={categoryData.category.name}
              className="w-full h-28 sm:h-32 md:h-36 lg:h-40 2xl:h-60 object-contain md:object-cover rounded"
            />
          </div>

          {/* Category Content */}
          <div className="p-3 sm:p-5 pt-3 flex flex-col flex-grow">
            <h3 className="text-sm sm:text-md inter font-normal 2xl:text-lg mb-1 sm:mb-2">
              {categoryData.category.name}
            </h3>

            <p className="text-gray-400 text-xs sm:text-sm font-normal mb-1 sm:mb-2">
              Starting From
            </p>

            <p className="text-[#0F172A] text-sm sm:text-md md:text-lg inter font-bold mb-2">
              Rs {""}
              {categoryData.category.price}
            </p>

            <NavLink
              to="/BuyScoredPracticeMockTests"
              state={{
                object: categoryData.vouchers,
                path: "get-payment-detail/",
              }}
              className="w-full block text-center text-xs sm:text-sm md:text-base lg:text-lg bg-[#ECECEC] hover:bg-blue-600 hover:text-white text-black be-vietnam font-medium py-2 px-4 rounded-xl transition-colors duration-300 mt-auto shadow-sm group-hover:shadow-md"
            >
              Buy Now
            </NavLink>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>


</div>

            {/*------------------------ Get Alfa PTE Portal Access -----------------------*/}
            {/* Only show the default "GGet Alfa PTE Portal Access" section when selectedCategory is "all" */}
            
              {/* <div className="w-[85%] mx-auto py-14">
                <p className="text-xl font-semibold lg:text-3xl lg:font-bold">
                  Get Alfa PTE Portal Access
                </p>
                <p className="text-xs text-gray-500 mb-10 mt-4">
                  We offer Alfa PTE Portal Access for 30, 60 and 90 days.
                  Choose a plan that suits you best.
                </p>
                <div className="my-4">
                 HIGHLIGHTED CHANGES START HERE
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Alfa_PTE_Portal?.data?.map((voucher) => (
                      <div
                        key={voucher.id}
                        className="bg-white rounded-lg border border-[#E2E8F0] shadow-[0_0_8px_rgba(59,130,246,0.12)] overflow-hidden flex flex-col"
                      >
                        Image Container
                        <div className="p-5 pb-0">
                          <img
                            src={voucher.image}
                            alt={voucher.name}
                            className="w-full h-48 object-cover rounded"
                          />
                        </div>
                        
                        Content Container - Grows to fill space
                        <div className="p-5 pt-3 flex flex-col flex-grow">
                          Title
                          <h3 className="text-lg be-vietnam font-medium mb-2">
                            {voucher.name}
                          </h3>
                          
                          Description - Grows to fill available space
                          <p className="text-md text-gray-300 mb-3 flex-grow">
                            {voucher.description}
                          </p>
                          
                          Details Container - Only takes needed space
                          <div className="mb-3">
                            {voucher.validity && (
                              <p className="text-md font-medium inter text-[#3651BF] mb-1">
                                Validity: {voucher.validity} days
                              </p>
                            )}
                          </div>
                          
                          Price
                          <p className="text-[#0F172A] text-lg font-semibold mb-4">
                            RS {Math.floor(voucher.price || 0)}
                          </p>
                          
                          Button - Always at bottom
                          <NavLink
                            to="/GetAlfaPTPortal"
                            state={{
                              name: voucher,
                              path: "aplha-pte-payment/",
                            }}
                            className="w-full block text-center bg-[#ECECEC] hover:bg-gray-300 text-black be-vietnam font-semibold py-2 px-4 rounded transition-colors mt-auto"
                          >
                            Buy Now
                          </NavLink>
                        </div>
                      </div>
                    ))}
                  </div>
                  HIGHLIGHTED CHANGES END HERE

                </div>
              </div> */}
          
            
            {/* Only show BuyVouchers when selectedCategory is "all" */}
             <BuyVouchers />
          </>
        )
      }
    </>
  );
};

export default ButPtevoucher;