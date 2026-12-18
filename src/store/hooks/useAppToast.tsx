import { useTheme } from "next-themes";
import { Bounce, type TypeOptions, toast } from "react-toastify";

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
