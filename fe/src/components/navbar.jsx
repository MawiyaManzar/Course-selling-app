import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex py-4 items-center px-8 bg-cyan-900 justify-between w-full'>
        <h2 className='text-2xl font-bold'>Umaryians</h2>
        <div className='flex gap-10'>
          <Link className='text-lg font-medium' to='/'>Home</Link>
          <Link className='text-lg font-medium' to='/signup'>Signup</Link>
          <Link className='text-lg font-medium' to='/signin'>Login</Link>
          <Link className='text-lg font-medium' to='/product'>Product</Link>
        </div>
    </div>
  )
}

export default Navbar