import React from 'react'
import logo from '../assets/logo.svg'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faBagShopping} from '@fortawesome/free-solid-svg-icons'
const Header = () => {
  return (
    <div className='header'>
        <div className='logo'>
            <img src={logo} alt=''/>
        </div>
        <div className='icon-shop'>
            <FontAwesomeIcon icon={faBagShopping}/>
            <span>0</span>
        </div>

    </div>
  )
}

export default Header