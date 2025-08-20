/** @format */
import React, { useState, useEffect, useRef } from 'react';

const medicines = [
	{
		id: 1,
		name: 'Paracetamol',
		price: 50,
		image:
			'https://th.bing.com/th/id/R.47851372f8d048dad0479185b1eb54ed?rik=LHR6RZBF6NcsqA&riu=http%3a%2f%2f5.imimg.com%2fdata5%2fSELLER%2fDefault%2f2022%2f5%2fOR%2fPH%2fWL%2f144505622%2fparacetamol-tablets-ip-500mg.jpeg&ehk=4xn7y%2beRoTMj4Yw31bXpBXLeU3%2foN%2bBhRSowVBBU6SU%3d&risl=&pid=ImgRaw&r=0',
	},
	{
		id: 2,
		name: 'Ibuprofen',
		price: 70,
		image:
			'https://th.bing.com/th/id/OIP.KGei0Qo1sK7mGjTaQYrq-wHaHa?w=176&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
	},
	{
		id: 3,
		name: 'Amoxicillin',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.8ipiYEIlvgg9ySJjpZEoBwHaGZ?w=233&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 4,
		name: 'Fexofenadine',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.6HAICnkLXcE0e6o7ZM_v1AHaHa?w=210&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 5,
		name: 'Naproxen',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.URBwCObUuJBy70NSkx58kgAAAA?w=209&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 6,
		name: 'Aspirin',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.BKievaGRsypLk8FfpQhvfwHaHN?w=177&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 7,
		name: 'Azithromycin',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.o3_WgnWl8VKhQUUjs4HgBAHaE2?w=257&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 8,
		name: 'Ciprofloxacin',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.M53BtaWZWlo5Zi5Tswu29QHaGo?w=223&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 9,
		name: 'Metformin',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.d3WrxzXQiTP1UlwOd_P_PAHaFj?w=281&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 10,
		name: 'Glibenclamide',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.uzMXPzdmhNzIxYIR_XvzzQHaHa?w=197&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 11,
		name: 'Omeprazole',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.s_Xu_rs9QHWe7BEePIm2SwHaHa?w=177&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 12,
		name: 'Ranitidine',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.qZOZNsqszp0BUfzN_RhbaQHaE8?w=255&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 13,
		name: 'Cetirizine',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.tUV1VPvxTAqtQnnWZPVztwHaHa?w=181&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 14,
		name: 'Loratadine',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.q8q-K_SuI34fA_Ep_Q9qZgHaE8?w=279&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 15,
		name: 'Salbutamol',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.NfqDxGCzTb-JLmOJdxGWMgHaGm?w=220&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 16,
		name: 'Dextromethorphan',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.SWYbZBjyom8tOlhP1ljaWwHaHa?w=180&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 17,
		name: 'Antacids (Maalox)',
		price: 120,
		image:
			'https://th.bing.com/th/id/OIP.xE_sdmEOGg0VcabSyZyQuAHaFN?w=226&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
	},
	{
		id: 18,
		name: 'Loperamide',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.8lf5qNWk0bAAXmZcv-sz3gHaGA?w=231&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 19,
		name: 'Simethicone',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.BCr9Fln5QiWSGW3cU7RFhQHaE8?w=258&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
	{
		id: 20,
		name: 'Fluconazole',
		price: 120,
		image:
			'https://www.bing.com/th/id/OIP.gSOkok_v_FNk-51103fGPQHaHa?w=204&h=211&c=8&rs=1&qlt=90&o=6&cb=thwsc4&pid=3.1&rm=2',
	},
];

const DrugStore = () => {
	const [cart, setCart] = useState([]);
	const [search, setSearch] = useState('');
	const [showCart, setShowCart] = useState(false);
	const cartRef = useRef(null);

	useEffect(() => {
		const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
		setCart(savedCart);
	}, []);
	const toggleCart = () => {
		setShowCart((prev) => !prev);
	};

	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart));
	}, [cart]);
	const addToCart = (medicine) => {
		const exist = cart.find((item) => item.id === medicine.id);
		if (exist) {
			setCart(
				cart.map((item) =>
					item.id === medicine.id ? { ...item, qty: item.qty + 1 } : item
				)
			);
		} else {
			setCart([...cart, { ...medicine, qty: 1 }]);
		}
	};

	const removeFromCart = (medicine) => {
		const exist = cart.find((item) => item.id === medicine.id);
		if (exist.qty === 1) {
			setCart(cart.filter((item) => item.id !== medicine.id));
		} else {
			setCart(
				cart.map((item) =>
					item.id === medicine.id ? { ...item, qty: item.qty - 1 } : item
				)
			);
		}
	};

	const getTotal = () => {
		return cart.reduce((acc, item) => acc + item.price * item.qty, 0);
	};

	const filteredMedicines = medicines.filter((med) =>
		med.name.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<section className='min-h-screen bg-gradient-to-br from-black via-gray-900 to-black px-4 py-10'>
			<div className='max-w-5xl mx-auto relative'>
				<div className='flex justify-between items-center mb-8  md:flex-row flex-col gap-4'>
					<h2 className='text-3xl font-bold text-blue-400'>
						💊 Pharmacy Store
					</h2>

					<div className='flex justify-between items-center mb-8 relative  gap-4'>
						<input
							type='text'
							placeholder='Search medicine...'
							className='px-4 py-2 rounded-lg bg-white/10 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500'
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<div
							className='relative'
							ref={cartRef}>
							<button
								onClick={toggleCart}
								className='relative bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md transition'>
								🛒 Cart
								{cart.length > 0 && (
									<span className='absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-0.5 rounded-full'>
										{cart.length}
									</span>
								)}
							</button>

							{showCart && (
								<div className='absolute  right-0 mt-2 w-80 bg-gray-900 border border-gray-700 rounded-xl shadow-lg p-6 z-50 '>
									<h3 className='text-xl font-bold text-blue-400 mb-4'>
										🛒 Your Cart
									</h3>
									{cart.length === 0 ? (
										<p className='text-gray-300'>Your cart is empty</p>
									) : (
										<>
											{cart.map((item) => (
												<div
													key={item.id}
													className='flex justify-between items-center text-white mb-3'>
													<span>
														{item.name} x {item.qty}
													</span>
													<div className='flex items-center gap-2'>
														<span>{item.price * item.qty} EGP</span>
														<button
															onClick={() => removeFromCart(item)}
															className='bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md text-sm'>
															Remove
														</button>
													</div>
												</div>
											))}
											<hr className='border-gray-700 my-3' />
											<p className='text-blue-400 font-bold text-lg'>
												Total: {getTotal()} EGP
											</p>
										</>
									)}
								</div>
							)}
						</div>
					</div>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
					{filteredMedicines.map((medicine) => (
						<div
							key={medicine.id}
							className='bg-gray-900/80 border border-gray-700 rounded-xl shadow-lg p-4 text-center hover:scale-105 transition-transform'>
							<img
								src={medicine.image}
								alt={medicine.name}
								className='mx-auto mb-4 rounded-lg'
							/>
							<h3 className='text-xl font-semibold text-white'>
								{medicine.name}
							</h3>
							<p className='text-blue-400 font-bold mb-3'>
								{medicine.price} EGP
							</p>
							<button
								onClick={() => addToCart(medicine)}
								className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md transition'>
								Add to Cart
							</button>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default DrugStore;
