import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import CaseShowcase from './components/CaseShowcase'
import PromoSection from './components/PromoSection'
import MiniGames from './components/MiniGames'
import Leaderboard from './components/Leaderboard'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <CaseShowcase />
      <PromoSection />
      <MiniGames />
      <Leaderboard />
      <Footer />
    </div>
  )
}

export default App
