"use client"

import Link from "next/link"
import Image from "next/image";
import NavLink from "@/app/Components/NavLink"
import { usePathname } from "next/navigation"
import PFLogoIcon from "@/public/printforge-logo-icon.png"


export default function Navbar() {
  const pathname = usePathname()
  console.log("Current pathname:", pathname)
  return (
    <header className="w-full bg-white">
      <nav className="flex justify-between px-6 py-4">
        <Link href="/">
          <div className="relative cursor-pointer">
            {/* Desktop Logo */}
            <Image
              src={PFLogoIcon.src}
              alt="PrintForge Logo"
              width={200}
              height={60} 
              className="hidden md:block"
            />
            
          </div>
        </Link>
        <ul className="flex items-center gap-2.5">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/3d-models" isActive={pathname.startsWith("/3d-models")}>3D Models
            </NavLink>
            <NavLink href="/about" isActive={pathname === "/3d-models"}>About</NavLink>   
        </ul>
      </nav>
    </header>
  )
}