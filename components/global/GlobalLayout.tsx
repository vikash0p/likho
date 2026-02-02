'use client';
import Navbar from '../navbar/Navbar';
import { ThemeProvider } from './theme-provider';
import ReduxToolkitProvider from './reduxToolkit-provider';
import { ToastContainer } from 'react-toastify';
import GlobalUserLoader from './GlobalUserLoader';
import Footer from '../navbar/Footer';
import { usePathname } from 'next/navigation';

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
