"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  HomeIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  InformationCircleIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const generalLinks = [
    { name: "Home", href: "/", icon: HomeIcon },
    { name: "Products", href: "/products", icon: ShoppingBagIcon },
    { name: "Cart", href: "/cart", icon: ShoppingCartIcon },
    { name: "About", href: "/about", icon: InformationCircleIcon },
    { name: "Contact", href: "/contact", icon: PhoneIcon },
  ];

  return (
    <aside
      className={`bg-gradient-to-b from-white to-gray-50 shadow-xl border-r border-gray-200 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      } md:w-64 h-full overflow-y-auto`}
    >
      <div className="p-4">
        {/* Collapse toggle for mobile */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="md:hidden mb-4 p-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 border border-gray-200"
        >
          {isCollapsed ? (
            <ChevronRightIcon className="h-5 w-5" />
          ) : (
            <ChevronDownIcon className="h-5 w-5" />
          )}
        </button>

        {!isCollapsed && (
          <>
            {/* General Navigation */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                Navigation
              </h3>
              <nav className="space-y-1">
                {generalLinks.map((link) => {
                  const IconComponent = link.icon;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex items-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-3 py-3 rounded-lg text-sm transition-all duration-200 group"
                    >
                      <IconComponent className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform duration-200" />
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
