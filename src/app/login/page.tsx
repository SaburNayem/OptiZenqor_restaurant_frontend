import { AuthPage } from "@/components/auth/auth-page";

export default function Page() {
  return (
    <AuthPage
      title="Welcome back"
      description="Sign in to access saved addresses, favorites, branch preferences, and order history."
      submitLabel="Log in"
      secondaryHref="/forgot-password"
      secondaryLabel="Forgot password?"
    />
  );
}
