import React from 'react';
import Navbar from '../layout/Navbar';
import { ThemeProvider } from './theme-provider';

const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<React.Fragment>
			<ThemeProvider
				attribute='class'
				defaultTheme='system'
				enableSystem
				disableTransitionOnChange
			>
				<Navbar />
				<div className='mt-14'>{children}</div>
			</ThemeProvider>
		</React.Fragment>
	);
};

export default GlobalLayout;
