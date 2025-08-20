/** @format */
import React, { useState } from 'react';

const services = [
	{ value: 'prescription', label: 'Prescription Refill' },
	{ value: 'consultation', label: 'Health Consultation' },
	{ value: 'blood-pressure', label: 'Blood Pressure Check' },
	{ value: 'diabetes-test', label: 'Diabetes Test' },
	{ value: 'nutrition', label: 'Nutritional Advice' },
	{ value: 'cholesterol', label: 'Cholesterol Test' },
	{ value: 'flu-shot', label: 'Flu Shot' },
	{ value: 'weight', label: 'Weight Management' },
	{ value: 'skin-care', label: 'Skin Care Consultation' },
];

const Appointment = () => {
	const [submitted, setSubmitted] = useState(false);

	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(true);
	};

	return (
		<section className='min-h-screen flex items-center justify-center bg-black px-4'>
			<div className='w-full max-w-lg bg-gray-900/80 rounded-2xl shadow-lg p-8 border border-gray-700'>
				{!submitted ? (
					<>
						<h2 className='text-2xl font-bold text-center text-blue-400 mb-6'>
							Book an Appointment
						</h2>
						<form
							className='space-y-4'
							onSubmit={handleSubmit}>
							<div>
								<label className='block text-sm mb-2 text-white'>
									Full Name
								</label>
								<input
									type='text'
									placeholder='Enter your full name'
									className='w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
									required
								/>
							</div>

							<div>
								<label className='block text-sm mb-2 text-white'>Email</label>
								<input
									type='email'
									placeholder='Enter your email'
									className='w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
									required
								/>
							</div>

							<div>
								<label className='block text-sm mb-2 text-white'>
									Phone Number
								</label>
								<input
									type='tel'
									placeholder='Enter your phone number'
									className='w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
									required
								/>
							</div>

							<div>
								<label className='block text-sm mb-2 text-white'>
									Select Service
								</label>
								<select
									className='w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
									required>
									<option value=''>Choose a service</option>
									{services.map((service) => (
										<option
											key={service.value}
											value={service.value}
											className='bg-black text-blue-400'>
											{service.label}
										</option>
									))}
								</select>
							</div>

							<div>
								<label className='block text-sm mb-2 text-white'>
									Preferred Date
								</label>
								<input
									type='date'
									className='w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
									required
								/>
							</div>

							<div>
								<label className='block text-sm mb-2 text-white'>
									Preferred Time
								</label>
								<input
									type='time'
									className='w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
									required
								/>
							</div>

							<button
								type='submit'
								className='w-full py-3 mt-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition duration-300 shadow-md'>
								Confirm Appointment
							</button>
						</form>
					</>
				) : (
					<div className='text-center'>
						<h2 className='text-2xl font-bold text-green-400 mb-4'>
							Appointment Confirmed
						</h2>
						<p className='text-gray-300'>
							Thank you! Your appointment has been booked successfully. We will
							contact you shortly to confirm the details.
						</p>
					</div>
				)}
			</div>
		</section>
	);
};

export default Appointment;
