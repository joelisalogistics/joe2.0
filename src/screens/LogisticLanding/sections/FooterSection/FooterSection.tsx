import React from "react";
import { Instagram, Facebook, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react";

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-start gap-4 md:gap-2.5 pt-0 pb-4 md:pb-5 px-4 md:px-5 w-full bg-white">
      <div className="flex flex-col items-start gap-8 md:gap-10 pt-12 md:pt-16 pb-8 md:pb-12 px-6 md:px-12 w-full bg-[#203544] rounded-3xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-start justify-between w-full gap-8 md:gap-12 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex flex-col items-start gap-4 md:gap-6 max-w-md">
            <img
              className="w-64 md:w-80 h-auto"
              alt="Joelisa Logistics Logo"
              src="/logo1.png"
            />
          </div>

          {/* Contact Information */}
          <div className="flex flex-col items-start gap-6 md:gap-8 flex-1 max-w-xl">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#2563eb]/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#2563eb]" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="[font-family:'Inter',Helvetica] font-semibold text-white text-lg md:text-xl tracking-[-0.25px]">
                  Address
                </h4>
                <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm md:text-base tracking-[-0.25px] leading-relaxed">
                  2897 St.Clair Avenue East, Toronto, ON M4B 1N5
                </p>
              </div>
            </div>

            {/* Phone Number */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#2563eb]/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#2563eb]" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="[font-family:'Inter',Helvetica] font-semibold text-white text-lg md:text-xl tracking-[-0.25px]">
                  Phone Number
                </h4>
                <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm md:text-base tracking-[-0.25px] leading-relaxed">
                  +1 (647) 886-0775
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#2563eb]/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-[#2563eb]" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="[font-family:'Inter',Helvetica] font-semibold text-white text-lg md:text-xl tracking-[-0.25px]">
                  Email
                </h4>
                <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm md:text-base tracking-[-0.25px] leading-relaxed">
                  info@joelisalogistics.ca
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-white/10 pt-6">
          <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm tracking-[-0.25px] text-center">
            Copyright ©2024 Joelisa Logistics. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
