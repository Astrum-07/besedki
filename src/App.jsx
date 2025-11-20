import React from 'react'
import Header from './components/Header'
import Showcase from './components/Showcase'
import Categories from './components/Categories'

import Second from './components/Second'
import Otziv from './components/Otziv'
import Nemnogo from './components/Nemnogo'
import Stat from './components/Stat'
import Footer from './components/Footer'
import Products from './components/products'



const App = () => {
  return (
    <div>
      <Header/>
      <Showcase/>
      <Categories/>
      <Products/>
      <Second/>
      <Otziv/>
      <Nemnogo/>
    <Stat/>
    <Footer/>
    </div>
  )
}

export default App