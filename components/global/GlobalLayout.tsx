import React from "react";
import Navbar from "../layout/Navbar";
import { ThemeProvider } from "./theme-provider";
import ReduxToolkitProvider from "./reduxToolkit-provider";
import { ToastContainer } from "react-toastify";
const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <React.Fragment>
      <ReduxToolkitProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <div className="mt-22">{children}</div>
          <ToastContainer />
        </ThemeProvider>
      </ReduxToolkitProvider>
    </React.Fragment>
  );
};

export default GlobalLayout;
