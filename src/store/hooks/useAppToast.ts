import { toast, Bounce, TypeOptions } from "react-toastify";
import { useTheme } from "next-themes";

export const useAppToast = () => {
  const { theme, systemTheme } = useTheme();

  const currentTheme = theme === "system" ? systemTheme : theme;

  const showToast = (message: string, type: TypeOptions = "default") =>
    toast(message, {
      type,
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: currentTheme === "dark" ? "dark" : "light",
      transition: Bounce,
    });

  const hideToast = () => toast.dismiss();

  return { showToast, hideToast };
};
