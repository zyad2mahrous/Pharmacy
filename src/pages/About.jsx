/** @format */
import { Pill, Stethoscope, Syringe } from 'lucide-react';

const About = () => {
	return (
		<div className='min-h-screen bg-black text-white flex flex-col items-center px-4 py-12'>
			<h2 className='text-3xl font-bold mb-8 text-center'>About Us</h2>

			<div className='bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg p-8 max-w-4xl text-center space-y-6'>
				<p className='text-gray-300 leading-relaxed'>
					Welcome to{' '}
					<span className='text-blue-400 font-semibold'>Al-Noor Pharmacy</span>.
					We are committed to providing high-quality healthcare products and
					reliable pharmaceutical services to our community. Our mission is to
					ensure your well-being through trusted medicines, professional
					guidance, and excellent customer care.
				</p>

				<div className='grid md:grid-cols-3 gap-8 mt-6'>
					<div className='flex flex-col items-center bg-white/5 rounded-xl p-6 hover:scale-105 transition-transform'>
						<Pill className='w-10 h-10 text-blue-500 mb-3' />
						<h3 className='font-bold text-lg mb-2'>Quality Medicines</h3>
						<p className='text-gray-400 text-sm'>
							We provide authentic prescription and over-the-counter medicines
							from trusted brands.
						</p>
					</div>

					<div className='flex flex-col items-center bg-white/5 rounded-xl p-6 hover:scale-105 transition-transform'>
						<Stethoscope className='w-10 h-10 text-blue-500 mb-3' />
						<h3 className='font-bold text-lg mb-2'>Pharmacist Consultation</h3>
						<p className='text-gray-400 text-sm'>
							Our licensed pharmacists are here to guide you with safe usage and
							proper dosage instructions.
						</p>
					</div>

					<div className='flex flex-col items-center bg-white/5 rounded-xl p-6 hover:scale-105 transition-transform'>
						<Syringe className='w-10 h-10 text-blue-500 mb-3' />
						<h3 className='font-bold text-lg mb-2'>Healthcare Services</h3>
						<p className='text-gray-400 text-sm'>
							We support your health needs with vaccination services, wellness
							products, and patient care advice.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;
