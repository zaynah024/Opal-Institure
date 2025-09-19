import React from "react";
import voc from "../assets/voc.svg";
// import { NavLink } from "react-router-dom";
import { NavLink,useLocation } from "react-router-dom";

import { VoucherDetails } from "../Services/VouchersDetail";

import Loader from "../Components/Loader"

const ComptiaVouchers = () => {

   const location = useLocation();
  const { object,path } = location.state || {}; // Retrieve the passed object
console.log("object",object)
console.log("path",path)
  const category_id = object?.id ; // Fallback to 1 if `object.id` is undefined

   const { data: Vouchers, isLoading, error } = VoucherDetails(category_id);

   console.log(Vouchers)

  

  return (
    <>
    {
      isLoading ?
      <Loader/>
    :
    <div>
      <div className="w-[80%] mx-auto">
        <div className="mt-10">
          <div className="text-center inter">
            <p className="text-xl font-semibold lg:text-3xl lg:font-bold ">{object?.name}</p>

            <p className="text-xs lg:text-lg mt-10 text-[#55595F]">
              Welcome to our CompTIA Exam Vouchers store, your one-stop solution
              for discounted and reliable voucher codes for all CompTIA
              certification exams.
            </p>
          </div>
        </div>
        <div className="flex justify-between mt-10">
          <p>Showing {Vouchers?.data.length} results</p>
          <select name="" id="">
            <option value="">Sort by</option>
            <option value="">Price</option>
            <option value="">Name</option>
            <option value="">Date</option>
          </select>
        </div>
        <div className="mx-auto mt-10 w-[90%]">
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
    {Vouchers?.data.map((val, i) => {
      return (
        <div
          key={i}
          className="group bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_0_8px_rgba(59,130,246,0.12)] 
                     hover:shadow-xl hover:-translate-y-1 transition duration-300 ease-out 
                     overflow-hidden flex flex-col"
        >
          {/* Image */}
          <div className="p-3 sm:p-5 pb-0">
            <img
              src={val?.image_url}
              alt={val?.name}
              className="w-full h-28 sm:h-32 md:h-36 lg:h-40 object-contain md:object-cover rounded"
            />
          </div>

          {/* Content */}
          <div className="p-3 sm:p-5 pt-3 flex flex-col flex-grow">
            <h3 className="text-sm sm:text-md inter font-semibold 2xl:text-lg mb-1 sm:mb-2">
              {val?.name}
            </h3>

            <p className="text-red-500 text-xs sm:text-sm font-semibold mb-2">
              Rs {val?.price}
            </p>

            <NavLink
              to={{
                pathname: "/buy-voucher",
              }}
              state={{ object: val, pathh: path }}
              className="w-full block text-center text-xs sm:text-sm md:text-base lg:text-lg 
                         bg-[#ECECEC] hover:bg-[#2f3aa0] hover:text-white text-black 
                         be-vietnam font-medium py-2 px-4 rounded-xl transition-colors 
                         duration-300 mt-auto shadow-sm group-hover:shadow-md"
            >
              Order Now
            </NavLink>
          </div>
        </div>
      );
    })}
  </div>
</div>

      </div>
    </div>
}
    </>
  );
};

export default ComptiaVouchers;
