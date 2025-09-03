import { HomeIcon } from '@primer/octicons-react'
import Link from 'next/link'
import React from 'react'
import { ActiveLink } from '../active-link/ActiveLink'

const navItems = [
  { label: 'About', path: '/about' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' }
]

export const Navbar = () => {
  return (
    <nav className='flex bg-blue-900 bg-opacity-30 w-full p-4 text-white justify-between'>
      <Link href={"/"} className='flex gap-2 items-center'>
        <HomeIcon className='mr-2' />
        <span>Home</span>
      </Link>
      {
        navItems.map(item => (
          <ActiveLink key={item.path} {...item} />
        ))
      }
    </nav>
  )
}

export default Navbar
