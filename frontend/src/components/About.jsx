import React from "react";
import MinhaFoto from '../assets/images/myimage.png'

const About = () => {
    return (
        <>
            <section id="about" className="bg-[#110f10] border-y border-[#353533]">
                <div className="container mx-auto px-4 sm:px-8 lg:px-12">
                    <div className="font-inter text-white">
                        <p className="text-gray-300 uppercase font-bold mb-8">About Me</p>

                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                            <img src={MinhaFoto} alt="Foto de Thierry" width={600} height={800} className="w-full md:w-2/6 lg:w-2/8 rounded-2xl object-cover aspect-[3/4]"/>

                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-4">Hi, I'm Thierry</h2>
                                <p className="text-gray-300 leading-relaxed text-justify">
                                    A software engineer passionate about creating modern, intuitive, and engaging digital experiences.
                                    <br></br>
                                    <br></br>
                                    With 3+ years of experience in software development, I enjoy working across the entire development process, 
                                    from crafting responsive and visually appealing interfaces to building robust backend solutions.
                                    <br></br>
                                    <br></br>
                                    I have a strong interest in frontend development, UI/UX, and turning ideas into functional, user-friendly applications. 
                                    My experience also includes technologies such as React, JavaScript, C#, .NET, and SQL.
                                    <br></br>
                                    <br></br>
                                    I'm always exploring new technologies, improving my skills, and looking for creative ways to build meaningful digital products.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About;