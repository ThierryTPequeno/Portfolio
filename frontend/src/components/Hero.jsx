import React from "react";
import { LuLinkedin, LuGamepad2} from "react-icons/lu";
import TypeWriterLoop from '../hooks/TypeWriterLoop';

const Hero = () => {

    const textoDigitando = TypeWriterLoop(["Software Engineer", "Full Stack Developer", "Web Developer"]);

    return (
        <section className="min-h-[calc(100vh-90px)] flex items-center">
            <div className="container mx-auto px-4">
                <div className="flex flex-col justify-center">
                    <h1 className="text-center mb-6 md:mb-8 font-nohemi">
                        <span className="block text-5xl sm:text-6xl md:text-[7rem] leading-none bg-gradient-to-r from-[#ff7927] to-[#8f00ff] bg-clip-text text-transparent">
                            {textoDigitando}
                        </span>
                    </h1>
                    <p className="text-center text-gray-300 mb-8 md:mb-12 text-sm md:text-base font-inter">
                        Creating scalable <span className="text-[#8f00ff]">web applications</span> with React, Python, .NET and modern technologies.
                    </p>
                </div>
                <div className="flex justify-center">  
                    <a href="#about" className="rounded-3xl flex items-center text-white border-2 border-[#1f1d1f] mr-4 px-6 py-3 md:px-8 md:py-4 bg-[#110f10] font-inter no-underline">
                        <LuGamepad2 /> <span className="hidden md:inline ml-2">Start</span>
                    </a>
                    <a href="" target="_blank" className="rounded-3xl text-white border-2 border-[#1f1d1f] px-6 py-3 md:px-8 md:py-4 bg-[#110f10] font-inter no-underline">
                        Download CV
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero;