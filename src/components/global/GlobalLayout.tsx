import React from 'react';
import Navbar from '../layout/Navbar';

const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<React.Fragment>
			<Navbar />
			<div className='mt-14'>{children}</div>
		</React.Fragment>
	);
};

export default GlobalLayout;
