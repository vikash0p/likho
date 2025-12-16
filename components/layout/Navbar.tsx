"use client";
import { NAVBAR, NAVBAR_LOGGED_IN } from "@/src/constant/navbar.constant";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Input } from "../ui/input";
import { useAppSelector } from "@/src/store/redux-toolkit/hooks";
import { ModeToggle } from "../user/ModeToggle";
export default function Navbar() {


  const pathname = usePathname();
  const {isAuthenticated}=useAppSelector((state)=>state.user)

  const MENU = isAuthenticated ? NAVBAR_LOGGED_IN : NAVBAR;

  const isActive = (path: string) =>
    pathname === path ? "text-primary font-semibold" : "";

  return (
    <nav className='w-full fixed top-0 left-0 z-50  border-b border-border '>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4'>
        {/* Logo */}
        <Image src='/images/logo.png' alt='logo' width={100} height={100} className='w-20 h-auto' loading='eager' />

        {/* Searchbar (hidden in mobile) */}
        <div className='hidden md:flex flex-1 justify-center'>
          <div className='w-full max-w-md'>
            <Input type='text' placeholder='Search your notes' />
          </div>
        </div>

        {/* Menu */}
        <ul className='hidden md:flex items-center gap-6'>
          {MENU.map(link => (
            <li key={link.path}>
              <Link href={link.path} className={`${isActive(link.path)}  transition-colors text-xl`}>
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <ModeToggle />
          </li>
        </ul>
      </div>
    </nav>
  );
}
