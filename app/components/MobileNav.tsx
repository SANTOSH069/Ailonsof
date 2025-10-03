"use client";
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/games', label: 'Games', icon: '🎮' },
  { href: '/merch', label: 'Merch', icon: '🛍️' },
  { href: '/ugc', label: 'UGC', icon: '✨' },
]

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <div className="w-full h-16 fixed bottom-0 left-0 right-0 lg:hidden flex items-center justify-center bg-white shadow-lg border-green-200 z-50">
      <ul className="flex justify-between items-center w-full max-w-md mx-auto  gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href} className="flex-1">
              <Link href={item.href} passHref>
                <div className={`flex flex-col items-center justify-center py-2 transition-all duration-200  cursor-pointer
                  ${isActive 
                    ? 'bg-green-600 text-white ' 
                    : 'hover:bg-green-200 '
                  }`}>
                  <span className="text-2xl mb-1">{item.icon}</span>
                  <span className={`font-bold text-sm ${isActive ? 'text-white' : 'text-green-900'}`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  )
}

export default MobileNav