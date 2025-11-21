import React, { useState } from 'react';
import img from '../img/ss.jpg';
import { RxCross1 } from "react-icons/rx";

const skill = [
  {
    id: 1,
    name: '🚀 Web Developer – Skill Highlights',
    level: 'I specialize in building modern, responsive web interfaces using HTML, CSS, Tailwind CSS, and JavaScript. I use React.js for creating dynamic, component-based front-end applications with effective state management and routing. On the back-end, I am learning Node.js and Express to build APIs and server-side logic, along with exploring MongoDB and MySQL for database integration.'
  },
  {
    id: 2,
    name: '💻 Programming Languages',
    level: 'I have a solid foundation in Python, including object-oriented programming, file handling, and basic algorithms. I’m comfortable with C and C++, focusing on debugging, syntax comprehension, and competitive programming. I regularly use JavaScript for dynamic web development, including ES6 features and DOM manipulation.'
  },
  {
    id: 3,
    name: '🧠 AI & Data Science',
    level: 'As a student of AI & Data Science at Green University of Bangladesh, I am exploring machine learning, data preprocessing, and model development. I work with Python libraries such as Pandas, NumPy, and Matplotlib for data analysis and visualization, and actively engage in projects to build real-world experience.'
  },
  {
    id: 4,
    name: '📸 Photography & Nature Passion',
    level: 'Photography is my creative outlet. I love capturing nature, landscapes, and emotional moments that reflect visual storytelling. This passion not only inspires me personally but also influences my design thinking and creativity in web and graphic projects.'
  },
  {
    id: 5,
    name: '🎨 Graphic Design',
    level: 'I design with tools like Photoshop, Illustrator, and Figma, working on academic and freelance projects. My portfolio includes logos, posters, UI/UX mockups, and brand visuals. I focus on aesthetics, typography, and user experience to deliver polished designs that communicate effectively.'
  },
  {
    id: 6,
    name: '📂 Version Control & Workflow',
    level: 'I am proficient with Git and GitHub, managing repositories, resolving merge conflicts, and maintaining clean commit histories. I follow best practices to ensure smooth collaboration and efficient project development.'
  },
  {
    id: 7,
    name: '🌐 Web Deployment',
    level: 'I have experience deploying live web projects using GitHub Pages, Netlify, and Vercel. I can configure domains, set up environments, and handle build processes for different platforms.'
  },
  {
    id: 8,
    name: '🚧 Debugging & Optimization',
    level: 'I troubleshoot code using techniques like console logging and breakpoints. I optimize performance by cleaning up the DOM, compressing assets, and applying lazy loading. Writing efficient, error-free code is a core part of my workflow.'
  }
];

const Skills = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleItem = (id) => {
    setActiveId(prevId => (prevId === id ? null : id));
  };

  return (
    <div className='flex flex-col item center justify-center p-1 md:p-6  bg-gray-100 dark:bg-gray-800'>
      <h1 className='text-3xl font-bold text-center mt-10 bg-gradient-to-r from-cyan-300 to-pink-600 bg-clip-text text-transparent'>
        My Skills
      </h1>
      <p className='text-center text-md mt-4'>Here are some of the skills I have acquired:</p>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 lg:mt-20 '>
        <div>
          {skill.map(item => (
            <div key={item.id} className='border-b-0 border-gray-300 p-4 rounded-lg mb-1'>
              <div 
                onClick={() => toggleItem(item.id)}
                className='cursor-pointer font-semibold text-lg py-1 lg:py-3 flex justify-between items-center hover:text-cyan-800 transition duration-300 '
              >
                {item.name}
                <div className='rotate-45 hover:rotate-90 ' >
                  <RxCross1 />
                </div>
              </div>
              {activeId === item.id && (
                <p className='mt-1 text-gray-100 leading-relaxed text-md'>{item.level}</p>
              )}
            </div>
          ))}
        </div>

        <div className='hidden lg:block '>
          <img src={img} alt="Skills" className='h-[700px] pl-20 w-lg rounded-lg shadow-lg  ' />
        </div>
      </div>
    </div>
  );
};

export default Skills;
