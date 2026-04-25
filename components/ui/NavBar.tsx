"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Landmark, Map, Info, Bot } from 'lucide-react';

export function NavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Parliament', path: '/parliament', icon: Landmark },
    { name: 'States', path: '/states', icon: Map },
    { name: 'Voting', path: '/voting', icon: Info },
    { name: 'AI Assistant', path: '/assistant', icon: Bot },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                I
              </div>
              <span className="font-bold text-xl text-primary hidden sm:block">
                India Election Assistant
              </span>
            </Link>
          </div>
          <div className="flex space-x-1 sm:space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-1.5 hidden md:block" />
                  <span className="hidden sm:block">{item.name}</span>
                  <Icon className="w-5 h-5 sm:hidden" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
