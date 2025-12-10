'use client';

import { NAVBAR, NAVBAR_LOGGED_IN } from '@/src/constant/navbar.constant';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
	const pathname = usePathname();

	const isLoggedIn = false; // <- change after implementing auth

	const MENU = isLoggedIn ? NAVBAR_LOGGED_IN : NAVBAR;

	const isActive = (path: string) =>
		pathname === path ? 'text-white font-semibold' : 'text-gray-200';

	return (
		<nav className='w-full bg-violet-500 shadow-md fixed top-0 left-0 z-50 '>
			<div className='max-w-6xl mx-auto px-4 py-3 flex items-center justify-between'>
				{/* Logo */}
				<Link href='/' className='text-2xl font-bold text-white'>
					Likho
				</Link>

				{/* Desktop Menu */}
				<ul className='hidden md:flex items-center gap-6'>
					{MENU.map((link) => (
						<li key={link.path}>
							<Link
								href={link.path}
								className={`${isActive(
									link.path
								)} hover:text-white transition`}
							>
								{link.name}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
}
