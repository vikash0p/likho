'use client';
import { usePathname } from 'next/navigation';
import { ToastContainer } from 'react-toastify';
import Footer from '../navbar/Footer';
import Navbar from '../navbar/Navbar';
import GlobalUserLoader from './GlobalUserLoader';
import ReduxToolkitProvider from './reduxToolkit-provider';
import { ThemeProvider } from './theme-provider';

const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
  const pathName = usePathname();
  return (
    <ReduxToolkitProvider>
      <GlobalUserLoader>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
          {!pathName?.includes('/notes') && <Navbar />}
          {children}
          {!pathName?.includes('/notes') && <Footer />}
          <ToastContainer />
        </ThemeProvider>
      </GlobalUserLoader>
    </ReduxToolkitProvider>
  );
};

export default GlobalLayout;
