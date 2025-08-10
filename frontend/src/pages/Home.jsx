import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPloicies from '../components/OurPloicies'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

function Home() {
  return (
    <div>

      <Hero />
      <LatestCollection />
      <BestSeller />
      <OurPloicies />
      <FAQ  />
     
    </div>
  )
}

export default Home
