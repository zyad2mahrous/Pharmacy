/** @format */
import { useState } from 'react';
import { PillBottle, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<header className='flex justify-between items-center bg-black px-6 py-4 border-b border-gray-800 relative'>
			<div className='flex items-center'>
				<div className='p-2 rounded-2xl bg-white/10 border border-white/15'>
					<PillBottle className='w-6 h-6 text-blue-500' />
				</div>
				<h3 className='text-sm sm:text-base font-bold text-white ml-4'>
					Al-Noor Pharmacy
				</h3>
			</div>

			<nav className='hidden md:flex gap-6'>
				<NavLink
					to='/home'
					end
					className={({ isActive }) =>
						`text-sm sm:text-base font-medium transition-colors ${
							isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
						}`
					}>
					Home
				</NavLink>
				<NavLink
					to='/home/appointments'
					className={({ isActive }) =>
						`text-sm sm:text-base font-medium transition-colors ${
							isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
						}`
					}>
					Appointments
				</NavLink>
				<NavLink
					to='/home/about'
					className={({ isActive }) =>
						`text-sm sm:text-base font-medium transition-colors ${
							isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
						}`
					}>
					About
				</NavLink>
				<NavLink
					to='/home/contact'
					className={({ isActive }) =>
						`text-sm sm:text-base font-medium transition-colors ${
							isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
						}`
					}>
					Contact
				</NavLink>
			</nav>

			<button
				className='md:hidden text-white'
				onClick={() => setIsOpen(!isOpen)}>
				{isOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
			</button>

			{isOpen && (
				<div className='absolute top-full left-0 w-full bg-black border-t border-gray-800 flex flex-col items-center gap-4 py-6 md:hidden z-50'>
					<NavLink
						to='/home'
						end
						onClick={() => setIsOpen(false)}
						className={({ isActive }) =>
							`text-base font-medium transition-colors ${
								isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
							}`
						}>
						Home
					</NavLink>

					<NavLink
						to='/home/appointments'
						onClick={() => setIsOpen(false)}
						className={({ isActive }) =>
							`text-base font-medium transition-colors ${
								isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
							}`
						}>
						Appointments
					</NavLink>
					<NavLink
						to='/home/about'
						onClick={() => setIsOpen(false)}
						className={({ isActive }) =>
							`text-base font-medium transition-colors ${
								isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
							}`
						}>
						About
					</NavLink>
					<NavLink
						to='/home/contact'
						onClick={() => setIsOpen(false)}
						className={({ isActive }) =>
							`text-base font-medium transition-colors ${
								isActive ? 'text-blue-500' : 'text-white hover:text-blue-400'
							}`
						}>
						Contact
					</NavLink>
				</div>
			)}
		</header>
	);
};

export default Navbar;
