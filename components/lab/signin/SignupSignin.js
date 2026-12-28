import React, { useState } from "react";
import { DiCodeigniter } from "react-icons/di";
import {
  FaFacebookSquare,
  FaLinkedin,
  FaTwitter,
  FaUserAlt,
} from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { HiLockClosed } from "react-icons/hi";
import { GrMail } from "react-icons/gr";

// Fixed in 2026: React state switches the forms (no DOM listeners left behind), the forms
// are a demo and send nothing, every field has its own id, the hidden form cannot be
// reached with Tab, the Sign Up form no longer peeks out on wide screens, and the box
// stacks on a phone.
const DEMO = "Demo only: nothing is sent or saved.";
const switchBtn = "font-[600] hover:underline";

const SignupSignin = () => {
  const [register, setRegister] = useState(false);
  const [note, setNote] = useState(DEMO);
  const demoSubmit = (e) => { e.preventDefault(); setNote("Demo only: nothing was sent."); };
  const show = (toRegister) => { setRegister(toRegister); setNote(DEMO); };
  return (
    <section
      id="lab-demo"
      className="min-h-screen pt-5 pb-8 lg:pb-0 relative bg-cover bg-center backdrop"
      style={{ backgroundImage: `linear-gradient(160deg, #2e1065 0%, #9f1239 55%, #c2410c 100%)` }}
    >
      <div
        className="relative mx-auto my-6 lg:my-0 flex flex-col lg:flex-row w-[92%] lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[75%] lg:h-[550px] rounded-[10px] bg-cover bg-center lg:transform lg:-translate-x-1/2 lg:-translate-y-1/2 "
        style={{ backgroundImage: `linear-gradient(160deg, #2e1065 0%, #9f1239 55%, #c2410c 100%)` }}
      >
        <div className="lg:w-[58%] lg:h-full bg-transparent p-6 sm:p-10 lg:p-[80px] flex flex-col gap-8 justify-between text-slate-200">
          <h2 className="flex text-[30px]">
            <DiCodeigniter aria-hidden="true" />
            Code
          </h2>

          <div className="">
            <h2 className="text-[40px] leading-9">
              Welcome!
              <br /> <span className="text-[25px]">To Our Website</span>
            </h2>
            <p className="text-[16px] my-[20px]">
              A sign-in page I designed in 2023. Switch between Sign In and Sign Up to see
              the forms slide.
            </p>
            <div className="flex text-[22px] gap-3 transition duration-200" aria-hidden="true">
              <FaFacebookSquare className="hover:transform hover:scale-125" />
              <FaLinkedin className="hover:transform hover:scale-125" />
              <AiFillInstagram className="hover:transform hover:scale-125" />
              <FaTwitter className="hover:transform hover:scale-125" />
            </div>
          </div>
        </div>
        <div className={`lg:w-[42%] h-[520px] lg:h-full relative logreg-box overflow-hidden ${register ? "active" : ""}`}>
          <div inert={register} className="absolute flex items-center justify-center bg-transparent w-full h-full backdrop-blur-[20px] rounded-[10px] lg:rounded-none lg:rounded-tr-[10px] lg:rounded-br-[10px] text-[#e4e4e4] form-box login">
            <form onSubmit={demoSubmit} className="w-full max-w-[340px] px-4 sm:px-0">
              <h2 className="text-[32px] font-medium text-center">Sign In</h2>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <GrMail />
                </span>
                <input type="email" id="signin-email" className="" placeholder=" " />
                <label htmlFor="signin-email" className="">
                  Email
                </label>
              </div>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <HiLockClosed />
                </span>
                <input type="password" id="signin-password" className="" placeholder=" " />
                <label htmlFor="signin-password" className="">
                  Password
                </label>
              </div>
              <div className="text-[14.5px] font-[500] mt-[-15px] mb-[15px] flex justify-between gap-3">
                <label>
                  <input type="checkbox" /> Remember Me{" "}
                </label>
                <button type="button" onClick={() => setNote("Demo only: there is no account to reset.")} className="hover:underline">
                  Forgot password?
                </button>
              </div>
              <button
                type="submit"
                className="w-full h-[45px] bg-[#c4103d] rounded-[4px] text-[#e4e4e4] font-[500] text-[16px] shadow"
              >
                Sign In
              </button>
              <p className="text-[13px] text-center mt-3" role="status">{!register && note}</p>
              <div className="text-[14.5px] font-[500] text-center mt-[25px]">
                <p>
                  Don&apos;t have an account?{" "}
                  <button type="button" onClick={() => show(true)} className={switchBtn}>
                    Sign Up
                  </button>
                </p>
              </div>
            </form>
          </div>
          <div inert={!register} className="absolute flex items-center justify-center bg-transparent w-full h-full backdrop-blur-[20px] rounded-[10px] lg:rounded-none lg:rounded-tr-[10px] lg:rounded-br-[10px] text-[#e4e4e4] transform translate-x-full duration-500 form-box register">
            <form onSubmit={demoSubmit} className="w-full max-w-[340px] px-4 sm:px-0">
              <h2 className="text-[32px] font-medium text-center">Sign Up</h2>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <FaUserAlt />
                </span>
                <input type="text" id="signup-name" className="" placeholder=" " />
                <label htmlFor="signup-name" className="">
                  Name
                </label>
              </div>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <GrMail />
                </span>
                <input type="email" id="signup-email" className="" placeholder=" " />
                <label htmlFor="signup-email" className="">
                  Email
                </label>
              </div>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <HiLockClosed />
                </span>
                <input type="password" id="signup-password" className="" placeholder=" " />
                <label htmlFor="signup-password" className="">
                  Password
                </label>
              </div>
              <div className="text-[14.5px] font-[500] mt-[-15px] mb-[15px] flex justify-between">
                <label>
                  <input type="checkbox" /> I agree to the terms & conditions{" "}
                </label>
              </div>
              <button
                type="submit"
                className="w-full h-[45px] bg-[#c4103d] rounded-[4px] text-[#e4e4e4] font-[500] text-[16px] shadow"
              >
                Sign Up
              </button>
              <p className="text-[13px] text-center mt-3" role="status">{register && note}</p>
              <div className="text-[14.5px] font-[500] text-center mt-[25px]">
                <p>
                  Already have an account?{" "}
                  <button type="button" onClick={() => show(false)} className={switchBtn}>
                    Sign In
                  </button>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignupSignin;
