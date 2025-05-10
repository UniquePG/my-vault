import LoginForm from "@/components/auth/loginForm";

export const metadata = {
  title: "Login | MyVault App",
  description: "Secure login into your vault.",
};

export default function LoginPage() {
  return (
    <div>
      <LoginForm />
    </div>
  );
}
