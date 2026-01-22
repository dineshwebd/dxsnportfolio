import './App.css'
import About from './assets/components/About'
import Blur from './assets/components/Blur'
import Contact from './assets/components/Contact'
import Education from './assets/components/Education'
import Hero from './assets/components/Hero'
import Navbar from './assets/components/Navbar'
import Projects from './assets/components/Projects'
import Tools from './assets/components/Tools'

function App() {

  return (
    <>  
    <Blur/>
    <main className='antialiased overflow-x-hidden max-w-7xl mx-auto
    relative z-10'>
      <Navbar/>
      <Hero/>
      <About/>
      <Projects/>
      {/* <Education/> */}
      <Tools/>
      <Contact/>
    </main>
    </>
  )
}

export default App
