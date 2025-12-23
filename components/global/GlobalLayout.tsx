import Navbar from '../navbar/Navbar';
import { ThemeProvider } from './theme-provider';
import ReduxToolkitProvider from './reduxToolkit-provider';
import { ToastContainer } from 'react-toastify';
import GlobalUserLoader from './GlobalUserLoader';

const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReduxToolkitProvider>
      <GlobalUserLoader>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
          <Navbar />
          <div className='mt-22'>{children}</div>
          <ToastContainer />
        </ThemeProvider>
      </GlobalUserLoader>
    </ReduxToolkitProvider>
  );
};

export default GlobalLayout;
