import React from 'react'
import { Header } from './components/Header.jsx'
import { NewHeroSection } from './components/NewHeroSection.jsx'
import { Introduction } from './components/Introduction.jsx'
import { CompanyDetail } from './components/CompanyDetail.jsx'
import { TeamCarousel } from './components/TeamCarousel.jsx'
import { Footer } from './components/Footer.jsx'


export const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <main className="home-content">
        <NewHeroSection />
        <Introduction />
        <CompanyDetail />
        <TeamCarousel />
      </main>
      <Footer />
    </div>
  )
}
