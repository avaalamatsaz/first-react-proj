import React, { useState } from 'react'
import Header from './components/Header'
import './App.css'
import './index.css'
import shop from './components/shop'
import products from './components/products'
const App = () => {
const [showshop,setshowshop] = useState(true);
  return (
    <div className='container'>
      <div className="header">
        <Header/>
      </div>
      {showshop? (
        <shop/>
      ) : (<products/>)
    }
    </div>
  )
}

export default App