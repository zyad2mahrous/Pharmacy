/** @format */
import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});

	const [submitted, setSubmitted] = useState(false);

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Form Submitted:', formData);
		setSubmitted(true);
		setFormData({ name: '', email: '', message: '' });
	};

	return (
		<div className='min-h-screen bg-black text-white flex flex-col items-center px-4 py-10'>
			<h2 className='text-3xl font-bold mb-8 text-center'>Contact Us</h2>

			<div className='grid md:grid-cols-2 gap-10 w-full max-w-5xl'>
				<div className='space-y-6'>
					<div className='flex items-center gap-3'>
						<Mail className='text-blue-500' />
						<p>alnoor.pharmacy@email.com</p>
					</div>
					<div className='flex items-center gap-3'>
						<Phone className='text-blue-500' />
						<p>+20 100 123 4567</p>
					</div>
					<div className='flex items-center gap-3'>
						<MapPin className='text-blue-500' />
						<p>شارع النور، القاهرة، مصر</p>
					</div>
				</div>

				<form
					onSubmit={handleSubmit}
					className='bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg space-y-4'>
					<input
						type='text'
						name='name'
						placeholder='Your Name'
						value={formData.name}
						onChange={handleChange}
						required
						className='w-full p-3 rounded-xl bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>

					<input
						type='email'
						name='email'
						placeholder='Your Email'
						value={formData.email}
						onChange={handleChange}
						required
						className='w-full p-3 rounded-xl bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>

					<textarea
						name='message'
						rows='4'
						placeholder='Your Message'
						value={formData.message}
						onChange={handleChange}
						required
						className='w-full p-3 rounded-xl bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'></textarea>

					<button
						type='submit'
						className='w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-xl font-bold transition-all duration-300'>
						Send Message
					</button>

					{submitted && (
						<div className='text-green-400 text-sm mt-2 '>
							<p className='mb-2'> Your Message is Send </p>
							<p>We will Call You</p>
						</div>
					)}
				</form>
			</div>
		</div>
	);
};

export default Contact;
