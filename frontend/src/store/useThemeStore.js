import {create} from "zustand"
import { Toaster } from "react-hot-toast";

export const useThemeStore = create((set)=> ({
    theme: localStorage.getItem("preferred-theme") || "forest",
    setTheme: (theme) =>{
        localStorage.setItem("preferred-theme", theme);
        set({theme})
    } 
}))