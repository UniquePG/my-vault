import { getDataFromLocalStorage } from "@/utils/localStorageServices";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}



export const getToken = ()=> {
  if (typeof window !== 'undefined') {
    return getDataFromLocalStorage('token');
  }
  return null;
}