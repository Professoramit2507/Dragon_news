import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa6";

const FindUsOn = () => {
  return (
    <div className="mt-4 ">
      <h2 className="text-2xl font-bold"> Find Us On</h2>

      <div className="">
        <div className="join join-vertical w-full">
          <button className="btn bg-base-100 join-item"> <FaFacebook></FaFacebook> Facebook</button>
          <button className="btn bg-base-100 join-item"><FaInstagram></FaInstagram>  Instagram</button>
          <button className="btn bg-base-100 join-item"><FaTwitter></FaTwitter>  Twitteer</button>
        </div>
      </div>
    </div>
  );
};

export default FindUsOn;
