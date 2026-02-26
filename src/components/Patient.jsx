import React from 'react';
import logo from "../img/logo.png";
import patientmain from "../img/patientmain.jpeg";
import patientsmall from "../img/patientsmall.jpeg";
import { Building2, Stethoscope } from 'lucide-react';

export const Patient = () => {
    return (
        <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto bg-white font-sans">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* ======================= */}
                {/* LEFT SIDE: IMAGES       */}
                {/* ======================= */}
                <div className="relative mt-8 lg:mt-0">

                    {/* Main Large Image (Doctor & Patient) */}
                    <div className="w-10/12 aspect-[4/5] rounded-2xl overflow-hidden shadow-lg relative z-10 ml-auto lg:ml-0">
                        <img
                            src={patientmain}
                            alt="Doctor consulting with patient"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Top Right Smaller Image (Hospital Ward) */}
                    <div className="absolute top-10 -right-4 md:-right-8 w-1/2 aspect-square md:aspect-video rounded-2xl overflow-hidden shadow-2xl z-20 border-[6px] border-white">
                        <img
                            src={patientsmall}
                            alt="Modern Hospital Facility"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Bottom Left Logo Badge */}
                    <div className="absolute -bottom-6 left-0 md:-left-8 bg-white p-6 rounded-2xl shadow-xl z-30 w-32 h-32 flex items-center justify-center border-b-4 border-[#1ca836]">
                        <img
                            src={logo}
                            alt="Company Logo"
                            className="w-full h-auto object-contain"
                        />
                    </div>

                    {/* Decorative Dot Grid (Replaced the generic lines for a cleaner look) */}
                    <div className="absolute -top-6 -left-6 z-0 opacity-20 hidden md:block">
                        <svg width="100" height="100" fill="none" viewBox="0 0 100 100">
                            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                <circle fill="#1ca836" cx="2" cy="2" r="2"></circle>
                            </pattern>
                            <rect x="0" y="0" width="100" height="100" fill="url(#dots)"></rect>
                        </svg>
                    </div>
                </div>


                {/* ======================= */}
                {/* RIGHT SIDE: CONTENT     */}
                {/* ======================= */}
                <div className="flex flex-col space-y-6 lg:pl-8">

                    {/* Headings */}
                    <div>
                        <span className="text-[#1ca836] font-bold tracking-[0.15em] text-sm uppercase mb-3 block">
                            Easy Book Consultation
                        </span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                            WE HELP OUR PATIENTS <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1ca836] to-green-500">
                                BOOK EASILY
                            </span>
                        </h2>
                    </div>

                    {/* Description with Green Left Border */}
                    <div className="border-l-4 border-[#1ca836] pl-6 py-2 bg-green-50/50 rounded-r-lg">
                        <p className="text-gray-600 leading-relaxed text-base">
                            Your health is our priority. We have streamlined our booking process to ensure you get the care you need without the wait. Schedule your consultation with our leading medical experts today.
                        </p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">

                        {/* Card 1: Hospital Details */}
                        <div className="flex items-center bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                            <div className="bg-[#1ca836] p-4 flex items-center justify-center self-stretch">
                                <Building2 className="w-8 h-8 text-white" strokeWidth={1.5} />
                            </div>
                            <div className="p-4">
                                <h4 className="text-md font-bold text-gray-900 mb-1">Hospital Details</h4>
                                <div className="flex flex-col text-xs text-gray-500 font-medium space-y-1">
                                    <span>• 150+ General Beds</span>
                                    <span>• Premium AC-Beds</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Services */}
                        <div className="flex items-center bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                            <div className="bg-[#1ca836] p-4 flex items-center justify-center self-stretch">
                                <Stethoscope className="w-8 h-8 text-white" strokeWidth={1.5} />
                            </div>
                            <div className="p-4">
                                <h4 className="text-md font-bold text-gray-900 mb-1">Expert Services</h4>
                                <div className="flex flex-col text-xs text-gray-500 font-medium space-y-1">
                                    <span>• 27 Medical Consultants</span>
                                    <span>• 17 Private Wards</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Book Online Button */}
                    <div className="pt-4">
                        <button className="bg-[#1ca836] text-white px-8 py-3.5 rounded-lg font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 uppercase text-sm tracking-wide">
                            Book Online Now
                        </button>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Patient;