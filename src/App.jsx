import React from 'react'
import Header from './assets/compount/Header.jsx'
import Main from './assets/compount/Main.jsx'
import About from './assets/compount/About.jsx'
import Skills from './assets/compount/Skills.jsx'

const App = () => {
  return (
    <div className=' text-gray-300 overflow-x-hidden'>
      <Header />
      <Main />
      <About />
      <Skills />
    </div>
  )
}

export default App
