import { AuthPage } from "@/components/auth/auth-page";

export default function Page() {
  return (
    <AuthPage
      title="Create your account"
      description="Join OptiZenqor Restaurant to save branch preferences, reorder favorites, and checkout faster."
      submitLabel="Create account"
      secondaryHref="/login"
      secondaryLabel="Already have an account?"
    />
  );
}
