/** @format */
import { useState } from 'react';
import back from '../assets/back.png';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, PillBottle } from 'lucide-react';

const Login = () => {
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
		if (!emailRegex.test(email)) {
			setError('Incorrect Email');
			return;
		}
		if (password.length < 6) {
			setError('Incorrect Password');
			return;
		}
		setError('');
		navigate('/home');
	};

	return (
		<div className='min-h-screen bg-black flex flex-col'>
			<div className='flex items-center p-4 bg-[#111] border-b border-[#333]'>
				<div className='p-2 rounded-2xl bg-white/10 border border-white/15'>
					<PillBottle className='w-6 h-6 text-blue-500' />
				</div>
				<span className='text-white font-bold ml-4'>Al-Noor Pharmacy</span>
			</div>

			<div className='flex-grow flex items-center justify-center px-4'>
				<div className='bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md'>
					<div className='flex justify-center mb-4'>
						<img
							src={back}
							alt='background'
							className='w-32 h-20 object-cover rounded-lg shadow-md'
						/>
					</div>

					<h2 className='text-2xl font-bold text-center text-white mb-6'>
						Login
					</h2>

					<form
						onSubmit={handleSubmit}
						className='space-y-6'>
						<div className='flex items-center bg-white/20 rounded-xl p-3 focus-within:ring-2 focus-within:ring-blue-500'>
							<Mail
								className='text-white mr-3'
								size={20}
							/>
							<input
								onChange={(e) => setEmail(e.target.value)}
								type='email'
								name='email'
								id='email'
								placeholder='Enter Your Email'
								className='bg-transparent flex-1 text-white placeholder-gray-400 focus:outline-none'
							/>
						</div>

						<div className='flex items-center bg-white/20 rounded-xl p-3 focus-within:ring-2 focus-within:ring-blue-500 relative'>
							<Lock
								className='text-white mr-3'
								size={20}
							/>
							<input
								onChange={(e) => setPassword(e.target.value)}
								type='password'
								name='password'
								id='password'
								maxLength={16}
								placeholder='Enter Your Password'
								className='bg-transparent flex-1 text-white placeholder-gray-400 focus:outline-none'
							/>
							<span className='absolute -bottom-5 right-0 text-xs text-gray-400 cursor-pointer underline'>
								Forget Password?
							</span>
						</div>

						{error && <p className='text-red-500 text-sm'>{error}</p>}

						<input
							type='submit'
							value='Login'
							className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl cursor-pointer transition-all duration-300'
						/>

						<p className='text-center text-sm text-gray-400 mt-4'>
							Don't have an account?{' '}
							<span className='underline cursor-pointer hover:text-blue-400'>
								Sign up
							</span>
						</p>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Login;
