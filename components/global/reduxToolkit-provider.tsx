"use client";
import { store } from "@/src/store/redux-toolkit/store";
import React from "react";
import { Provider } from "react-redux";
const ReduxToolkitProvider = ({ children }: { children: React.ReactNode }) => {
  return <Provider store={store}>{children}</Provider>;
};

export default ReduxToolkitProvider;
