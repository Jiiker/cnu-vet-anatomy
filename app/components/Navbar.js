"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Professor", path: "/professor" },
    { name: "Members", path: "/members" },
    { name: "Publications", path: "/publications" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className='bg-white sticky top-0 z-50 shadow-md'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* 로고 */}
          <Link
            href='/'
            className='flex items-center space-x-2 font-bold text-lg'
            style={{ color: "var(--cnu-blue)" }}
          >
            {/* 현미경 아이콘 (Font Awesome fa-microscope SVG) */}
            <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 512 512'>
              <path d='M160 320h12v16c0 8.84 7.16 16 16 16h40c8.84 0 16-7.16 16-16v-16h12c17.67 0 32-14.33 32-32V64c0-17.67-14.33-32-32-32V16c0-8.84-7.16-16-16-16h-64c-8.84 0-16 7.16-16 16v16c-17.67 0-32 14.33-32 32v224c0 17.67 14.33 32 32 32zm304 128h-1.29C493.24 413.99 512 369.2 512 320c0-105.88-86.12-192-192-192v64c70.58 0 128 57.42 128 128s-57.42 128-128 128H48c-26.51 0-48 21.49-48 48 0 8.84 7.16 16 16 16h480c8.84 0 16-7.16 16-16 0-26.51-21.49-48-48-48zm-360-32h208c4.42 0 8-3.58 8-8v-16c0-4.42-3.58-8-8-8H104c-4.42 0-8 3.58-8 8v16c0 4.42 3.58 8 8 8z' />
            </svg>
            <span>CNU VET ANATOMY</span>
          </Link>

          {/* 데스크톱 메뉴 */}
          <div className='hidden md:flex space-x-8'>
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`text-sm font-medium transition-colors border-b-2 ${
                  pathname === item.path
                    ? "border-[var(--cnu-blue)]"
                    : "text-gray-600 border-transparent"
                }`}
                style={
                  pathname === item.path ? { color: "var(--cnu-blue)" } : {}
                }
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* 모바일 햄버거 버튼 */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden p-2 rounded-md text-gray-600'
          >
            <svg
              className='w-6 h-6'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              {isOpen ? (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              ) : (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 6h16M4 12h16M4 18h16'
                />
              )}
            </svg>
          </button>
        </div>

        {/* 모바일 메뉴 */}
        {isOpen && (
          <div className='md:hidden pb-4'>
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`block py-2 px-4 text-sm font-medium ${
                  pathname === item.path ? "bg-blue-50" : "text-gray-600"
                }`}
                style={
                  pathname === item.path ? { color: "var(--cnu-blue)" } : {}
                }
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
