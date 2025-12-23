"use client";
import { Provider } from "react-redux";
import { store, } from "@/src/store/redux-toolkit/store";

const ReduxToolkitProvider = ({ children }: { children: React.ReactNode }) => {
  return <Provider store={store}>{children}</Provider>;
};

export default ReduxToolkitProvider;
