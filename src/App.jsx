/** @format */

import './App.css';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import MainLayout from './layout/MainLayout';
import Contact from './pages/Contact';
import About from './pages/About';
import DrugStore from './pages/DrugStore';
import Appointments from './pages/Appointments';

function App() {
	return (
		<>
			<Routes>
				<Route
					path='/'
					element={<Login />}
				/>
				<Route
					path='/home'
					element={<MainLayout />}>
					<Route
						index
						element={<DrugStore />}
					/>
					<Route
						path='appointments'
						element={<Appointments />}
					/>
					<Route
						path='contact'
						element={<Contact />}
					/>
					<Route
						path='about'
						element={<About />}
					/>
				</Route>
			</Routes>
		</>
	);
}

export default App;
