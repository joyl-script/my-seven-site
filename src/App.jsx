import React, { useState } from "react"
import Header from './components/header/Header'
import Welcome from './components/welcome/Welcome'
import Brand from './components/brand/Brand'
import Arrival from './components/arrival/Arrival'
import Payday from './components/payday/Payday'
import Young from './components/young/Young'
import Mobile from './components/mobile/Mobile'
import Community from './components/community/Community'
import Footer from './components/footer/Footer'



function App() {

  return (
  <div className="App">
  <Header/>
  <Welcome/>
  <Brand/>
  <Arrival/>
  <Payday/>
  <Young/>
  <Mobile/>
  <Community/>
  <Footer/>
  </div>
  )
}


export default App
