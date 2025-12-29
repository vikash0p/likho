import Navbar from '../navbar/Navbar';
import { ThemeProvider } from './theme-provider';
import ReduxToolkitProvider from './reduxToolkit-provider';
import { ToastContainer } from 'react-toastify';
import GlobalUserLoader from './GlobalUserLoader';
import Footer from "../navbar/Footer";

const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReduxToolkitProvider>
      <GlobalUserLoader>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
          <Navbar />
          {children}
          <Footer/>
          <ToastContainer />
        </ThemeProvider>
      </GlobalUserLoader>
    </ReduxToolkitProvider>
  );
};

export default GlobalLayout;
