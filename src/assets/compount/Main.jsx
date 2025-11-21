import React from 'react'
import Img from '../img/IMG_3178.jpg'
import Button from './Button';
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";



const Main = () => {
    return (
        <div>
            <div className='w-100% md:h-[600px] bg-gradient-to-br from-slate-700 to-gray-900  md:bg-gradient-to-br md:from-gray-800 md:to-white '>
                <div className='flex justify-center-safe md:mb-10'>
                    <h1 className='text-2xl md:text-3xl font-bold text-center mt-10 bg-gradient-to-r from-cyan-300 to-pink-600 bg-clip-text text-transparent '>Welcome to My Portfolio </h1>
                </div>
                <div className=''>
                    <div className='grid grid-cols-1 md:grid-cols-2 mx-[6px] md:mx-[50px] h-auto md:w-auto md:h-[500px] md:bg-gradient-to-br from-cyan-900 to-gray-950 md:rounded-4xl '>
                        <div className='flex flex-col justify-center'>
                            <img
                                src={Img}
                                className='w-[280px] h-[380px] md:w-[400px] md:h-[540px] md:mr-30  mx-auto mt-10 rounded-4xl'
                                alt="A young man stands outdoors smiling warmly at the camera, wearing casual clothing. The background features greenery and soft natural light, creating a welcoming and relaxed atmosphere."
                            />
                        </div>
                        <div className=''>
                            <h1 className='text-[13px]  text-center mx-1 mt-10 md:mt-20 md:pr-45  md:text-[16px] h-auto w-auto md:w-[720px] md:h-[220px] '>
                                Hi, I'm <b className='text-[18px]'>Shommo Khastagir</b>.
                                I’m currently studying <b className='text-[16px]'>Artificial Intelligence and Data Science</b> at <a href="https://green.edu.bd/" className='text-cyan-600 underline'>Green University of Bangladesh</a>, where I strive to explore the cutting-edge potential of modern technologies. Alongside my academic journey, I actively pursue <b className='text-[16px]'>web development</b> projects to sharpen my technical skills and bring ideas to life.<br></br>
                                At my university, I serve as the Head of the <b className='text-[16px]'>Programming and Technical Society—leading initiatives, mentoring fellow students</b>, and driving innovation through collaboration and hands-on learning.
                                Outside the tech world, I find joy in sports, traveling to new destinations, and nurturing my garden—these hobbies keep me curious, balanced, and inspired.

                            </h1>
                            <div>
                                <div className='flex justify-center gap-[10px] md:gap-[20px] items-center my-8  md:mt-8 text-[10px] md:text-[18px] '>
                                    <Button
                                        label="See My work"
                                        onClick={() => alert("Navigating to your projects!")}
                                        className="bg-gradient-to-br from-rose-700 to-black  hover:bg-indigo-800 text-white font-semibold py-2 px-6 rounded mt-6"
                                    />
                                    <Button
                                        label="View Projects"
                                        onClick={() => alert("Navigating to your projects!")}
                                        className="bg-gradient-to-br from-cyan-700 to-black  hover:bg-indigo-800 text-white font-semibold py-2 px-6 rounded mt-6"
                                    />
                                    <Button
                                        label="Contact Me"
                                        onClick={() => alert("Navigating to your projects!")}
                                        className="bg-gradient-to-br from-fuchsia-600 to-black font-semibold py-2 px-6 rounded mt-6"
                                    />
                                </div>
                                <div>
                                    <div className='flex justify-center gap-[45px] items-center my-10 text-[18px] md:text-[30px] text-white'>
                                        <a href="https://www.facebook.com/shommo.khastagir" target="_blank" rel="noopener noreferrer">
                                            <CiFacebook className=' hover:text-blue-600' />
                                        </a>
                                        <a href="https://www.instagram.com/shommo_khastagir/" target="_blank" rel="noopener noreferrer">
                                            <FaInstagram className=' hover:text-pink-600' />
                                        </a>
                                        <a href="https://github.com/Shommokhastagir" target="_blank" rel="noopener noreferrer">
                                            <FaGithub className=' hover:text-red-600' />
                                        </a>
                                        <a href="https://www.linkedin.com/in/shommo-khastagir-b0a1b4252/" target="_blank" rel="noopener noreferrer">
                                            <FaLinkedinIn className=' hover:text-blue-700    ' />
                                        </a>    
                                        <a href="https://twitter.com/ShommoKhastagir" target="_blank" rel="noopener noreferrer">
                                            <FaTwitter className=' hover:text-blue-400' />           
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div>

                </div>
            </div>
        </div>
    )
}

export default Main
