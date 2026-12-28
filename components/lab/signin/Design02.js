import React, { useEffect, useRef, useState } from "react";
import {

  FaUserAlt,
} from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import { HiLockClosed } from "react-icons/hi";
import { GrMail } from "react-icons/gr";

import Nav4 from "./Nav4";

// Fixed in 2026: React state opens, closes and switches the box (no DOM listeners left
// behind), the forms are a demo and send nothing, labels sit on the line until you type,
// every field has its own id, hidden forms cannot be reached with Tab, and the layout
// stacks on a phone.
const DEMO = "Demo only: nothing is sent or saved.";

const Design02 = () => {
    const formData = [
        {
          title: "Sign In",
          fields: [
            {
              id: "glass-signin-email",
              type: "email",
              label: "Email",
              icon: <GrMail />,
            },
            {
              id: "glass-signin-password",
              type: "password",
              label: "Password",
              icon: <HiLockClosed />,
            },
          ],
          checkboxLabel: "Remember Me",
          forgotPasswordLabel: "Forgot password?",
          submitLabel: "Sign In",
          registerLabel: "Register",
        },
        // add more form data objects as needed
      ];
    const [open, setOpen] = useState(false);
    const [register, setRegister] = useState(false);
    const [note, setNote] = useState(DEMO);
    const firstField = useRef(null);
    const demoSubmit = (e) => { e.preventDefault(); setNote("Demo only: nothing was sent."); };
    const show = (toRegister) => { setRegister(toRegister); setNote(DEMO); };
    useEffect(() => {
        if (open) firstField.current?.focus({ preventScroll: true });
      }, [open]);
  return (
    <section
      id="lab-demo"
      className="flow-root min-h-screen pb-10 bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(160deg, #0b2a55 0%, #06223F 100%)` }}
    >
      <Nav4 onLogin={() => setOpen(true)} open={open} />
      <div className="flex flex-col lg:flex-row justify-center items-center mt-8 px-4">
        <div className="text bg-black lg:mr-4 mb-4 h-[400px] w-[500px] text-white flex  rounded-lg">
          <span className="first-text text-[40px]">I&apos;m a</span>
          <ul className="sec-text text-[40px] text-[#0ef] px-[20px]">
            <li><span>Frontend Developer</span></li>
            <li><span>Freelancer</span></li>
            <li><span>Designer</span></li>
          </ul>
        </div>
        <div
          id="glass-login"
          inert={!open}
          onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
          className={`w-full max-w-[400px] h-[440px] relative logreg-box log overflow-hidden border border-[rgba(255,255,255,.5)] rounded-[20px] bg-transparent backdrop-blur-[20px] ${open ? "active-popup" : ""} ${register ? "active" : ""}`}
        >
          <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="icon-close absolute top-0 right-0 w-[45px] h-[45px] bg-[#162938] text-[1.5rem] text-white flex items-center justify-center rounded-bl-[20px] cursor-pointer z-[1]">
            <AiOutlineClose aria-hidden="true" />
          </button>
         {
            formData.map((form,index)=>(
                <div key={index} inert={register} className="absolute flex items-center justify-center bg-transparent w-full h-full  rounded-tr-[10px] rounded-br-[10px] text-[#e4e4e4] form-box login">
                <form onSubmit={demoSubmit} className="w-full px-[30px]">
                  <h2 className="text-[32px] font-medium text-center">{form.title}</h2>
                  {
                    form.fields.map((field,index)=>(
                        <div key={index} className=" input">
                    <span className="icon" aria-hidden="true">
                    {field.icon}
                    </span>
                    <input ref={index === 0 ? firstField : undefined} type={field.type} id={field.id} className="" placeholder=" " />
                    <label htmlFor={field.id} className="">
                    {field.label}
                    </label>
                  </div>
                    ))
                  }

                  <div className="text-[14.5px] font-[500] mt-[-15px] mb-[15px] flex justify-between gap-3">
                    <label>
                      <input type="checkbox" /> {form.checkboxLabel}{" "}
                    </label>
                    <button type="button" onClick={() => setNote("Demo only: there is no account to reset.")} className="hover:underline">
                      {form.forgotPasswordLabel}
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full h-[45px] bg-[#162938] rounded-[4px] text-[#e4e4e4] font-[500] text-[16px] shadow"
                  >
                    {form.submitLabel}
                  </button>
                  <p className="text-[13px] text-center mt-3" role="status">{!register && note}</p>
                  <div className="text-[14.5px] font-[500] text-center mt-[25px]">
                    <p>
                      Don&apos;t have an account?{" "}
                      <button type="button" onClick={() => show(true)} className="font-[600] hover:underline">
                        {form.registerLabel}
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            ))
         }
          <div inert={!register} className="absolute flex items-center justify-center bg-transparent w-full h-full  rounded-tr-[10px] rounded-br-[10px] text-[#e4e4e4] transform translate-x-full duration-500 form-box register">
            <form onSubmit={demoSubmit} className="w-full px-[30px]">
              <h2 className="text-[32px] font-medium text-center">Sign Up</h2>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <FaUserAlt />
                </span>
                <input type="text" id="glass-signup-name" className="" placeholder=" " />
                <label htmlFor="glass-signup-name" className="">
                  Name
                </label>
              </div>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <GrMail />
                </span>
                <input type="email" id="glass-signup-email" className="" placeholder=" " />
                <label htmlFor="glass-signup-email" className="">
                  Email
                </label>
              </div>
              <div className=" input">
                <span className="icon" aria-hidden="true">
                  <HiLockClosed />
                </span>
                <input type="password" id="glass-signup-password" className="" placeholder=" " />
                <label htmlFor="glass-signup-password" className="">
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
                className="w-full h-[45px] bg-[#162938] rounded-[4px] text-[#e4e4e4] font-[500] text-[16px] shadow"
              >
                Sign Up
              </button>
              <p className="text-[13px] text-center mt-3" role="status">{register && note}</p>
              <div className="text-[14.5px] font-[500] text-center mt-[25px]">
                <p>
                  Already have an account?{" "}
                  <button type="button" onClick={() => show(false)} className="font-[600] hover:underline">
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

export default Design02;
