import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Clients from './components/Clients'
import AccredianEdge from './components/AccredianEdge'
import Cat from './components/Cat'
import Fqs from './components/Fqs'
import Testimonials from './components/Testimonials'

const page = () => {
  return (
    <div className='min-h-screen overflow-x-hidden bg-gray-100'>
      <Navbar />
      <Hero />
      <Stats />
      <Clients />
      <AccredianEdge />
      <Cat/>
      <Fqs/>
      <Testimonials/>

    </div>
    )
}

export default page
