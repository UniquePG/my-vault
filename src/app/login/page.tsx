"use client";
import LoginForm from "@/components/auth/loginForm";
import { getDataFromLocalStorage } from "@/utils/localStorageServices";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const isTokenValid = (token: string): boolean => {
  try {
    const payloadBase64 = token.split(".")[1];
    const payload = JSON.parse(atob(payloadBase64));
    return Date.now() < payload.exp * 1000;
  } catch {
    return false;
  }
};

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    const token = getDataFromLocalStorage<string>("token");
    if (token && isTokenValid(token)) {
      router.replace("/dashboard"); // already logged in
    }
  }, [router]);
  return (
    <div>
      <LoginForm />
    </div>
  );
}
