import React from 'react';
import Card1 from '../img/Card (1).png';
import Card2 from '../img/Card (2).png';
import Card3 from '../img/Card (3).png';
import Card4 from '../img/Card (4).png';
import Card5 from '../img/Card (5).png';
import Card6 from '../img/Card.png';
import Button from './Button';
import { HiArrowSmallRight } from "react-icons/hi2";


const items = [
    { id: 1, logo: Card1, link: 'https://www.slack.com/' },
    { id: 2, logo: Card2, link: 'https://www.amazon.com/' },
    { id: 3, logo: Card3, link: 'https://www.adobe.com/' },
    { id: 4, logo: Card4, link: 'https://www.zapier.com/' },
    { id: 5, logo: Card5, link: 'https://www.spotify.com/' },
    { id: 6, logo: Card6, link: 'https://www.zoom.com/' }
];

const about = [
    { 
        id: 1, 
        Header: 'WEB-DEVELOPER 💻🚀', 
        explain: 'I am a Front-End Developer passionate about design-driven coding. I build responsive, engaging websites with HTML, CSS, and JavaScript. React and Tailwind are my creative playgrounds. Every project sharpens my UI/UX skills. I am always learning, always improving. Front-end is my passion, and my future is bright! 🌟 Want help matching this to your portfolio theme or styling it with cool effects? Let’s make it pop! My favorite part is seeing ideas come alive on screen.' 
    },
    { 
        id: 2, 
        Header: 'Graphic Designer 🎨✨', 
    explain: 'I am a passionate graphic designer with experience in academic and freelance projects. I"xedqw3e  ve created designs for my university and worked with clients independently. My focus is on clean, creative visuals that communicate ideas clearly. Design isn’t just what I do—it’s who I am. 🖌️ Want me to tweak the style for a portfolio section or LinkedIn bio? Just say the word! I love experimenting with color and layout for unique results.' 
    },
    { 
        id: 3, 
        Header: 'AI-Data Science 🤖📊', 
        explain: "Studying AI & Data Science at Green University of Bangladesh. Skilled in Python, data analysis, and machine learning basics. Exploring how AI turns data into smart solutions. Driven by real-world problem solving and innovation. 🚀📊 Want me to combine this with your design intro for a clean, multi-skill profile? Just say the word! I enjoy discovering patterns and insights hidden in data." 
    },
    { 
        id: 4, 
        Header: 'Photography 📷🌄', 
        explain: "I'm passionate about photography, capturing moments that speak without words. Whether it's nature, people, or candid scenes—my lens explores emotion and perspective. I see photography as both art and expression, blending light with storytelling. Each photo is a frame of curiosity, creativity, and connection. Photography helps me see the world in new ways every day." 
    },
    { 
        id: 5, 
        Header: 'Machine Learning 🧠🔍', 
        explain: 'I am currently learning Machine Learning, focusing on real-world applications and intelligent decision-making. Through Python, algorithms, and data handling, I’m exploring how machines learn patterns and improve over time. It’s a journey of turning raw data into smart insights—and I’m excited to grow in this field. Every new model I build teaches me something valuable.' 
    },
    { 
        id: 6, 
        Header: 'Explore the World 🌍✈️', 
        explain: 'I am an explorer—of both code and the natural world. Studying AI and Data Science, I thrive on building smart systems, solving problems, and crafting digital experiences. At the same time, nature inspires my creativity—from gardening to travel, I find fresh ideas in every leaf and landscape. Blending technology with design, logic with emotion—I aim to create with purpose and curiosity. Adventure fuels my imagination and keeps me motivated.' 
    },    
   
];

const About = () => {
    return (
        <div className=' bg-gradient-to-br from-cyan-900 to-green-200 '>
            <div className='grid grid-cols-6 md:gap-4 px-[15px] bg-black py-[10px] md:mt-[180px] md:bg-gradient-to-t md:from-black md:to-gray-200'>
                {items.map((item) => (
                    <div key={item.id} className=''>
                        <a href={item.link} target='_blank' rel='noopener noreferrer'>
                            <div className=''>
                                <img
                                    src={item.logo}
                                    alt={`Card ${item.id}`}
                                />
                            </div>
                        </a>
                    </div>
                ))}
            </div>
            <div className='px-1 md:px-10'>
                <h1 className='text-center text-[26px] md:text-[35px] font-bold pt-8 mb-2 md:mb-10'>
                    Personal Information
                </h1>
                <div>
                    <h1 className='text-center text-[18px] md:text-[25px] font-bold mb-5'>
                        I am a <span className='text-cyan-500'>Web Developer</span> and <span className='text-cyan-500'>AI Enthusiast</span> with a passion for creating innovative solutions.
                    </h1>
                    <p className='text-center text-[16px] md:text-[22px] mb-10'>
                        I love exploring new technologies and applying them to real-world problems. My goal is to contribute to projects that make a positive impact on society.
                    </p>

                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 px-4 md:px-20 py-10 '>
                {about.map((item) => (
                    <div key={item.id} className='bg-gradient-to-br from-gray-800 to-gray-900 text-white p-6 mb-6 flex flex-col justify-start items-center rounded-lg mx-4 md:h-auto'>
                        <h2 className='text-[18px] md:text-[25px] font-bold my-5 md:my-10'>{item.Header}</h2>
                        <p className='text-[15px] md:text-[15px]'>{item.explain}</p>
                        <Button
                            className=' mt-4 px-6 py-2 bg-gradient-to-br from-emerald-300 to-cyan-900 text-white rounded hover:bg-cyan-600 transition duration-300 '
                            label={<span className='flex justify-center items-center gap-2'>Learn More <HiArrowSmallRight /></span>}
                            onClick={() => alert(`More about ${item.Header}`)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default About;
