import { useCallback, useState } from 'react';
import { BootLoader } from './components/Bootloader/Bootloader';
import { Navbar } from './components/Navbar/Navbar';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contactsection';
import { Footer } from './pages/Footer/Footer';
import { Hero } from './pages/Hero/Hero';
import { Projects } from './pages/Projects/Projects';
import { Skills } from './pages/Skills/Skills';

function App() {
	const [booted, setBooted] = useState(false);
  const handleBoot = useCallback(() => setBooted(true), []);
	 
	return (
		<>
	  {!booted && <BootLoader onComplete={handleBoot} />}
	  {booted && (
		<div>
			<Navbar />
			<Hero />
			<About />
			<Skills />
			<Projects />
			<Contact/>
			 <Footer /> 
			 </div>
		)}
		</>
	);
}

export default App;
