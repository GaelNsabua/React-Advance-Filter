import React from 'react'
import "./nav.css"
import { FiHeart } from 'react-icons/fi'
import { AiOutlineShopping, AiOutlineShoppingCart, AiOutlineUserAdd } from 'react-icons/ai'

const Nav = ({query,handleInputChange}) => {
  return (
    <nav>
      <div className="nav-container">
        <input type="text" className='search-input' value={query} onChange={handleInputChange} placeholder='Enter your search shoes...' />
      </div>

      <div className="profile-container">
        <a href="#">
            <FiHeart className='nav-icons' />
        </a>

        <a href="#">
            <AiOutlineShoppingCart className='nav-icons' />
        </a>

        <a href="#">
            <AiOutlineUserAdd className='nav-icons' />
        </a>
      </div>
    </nav>
  )
}

export default Nav
