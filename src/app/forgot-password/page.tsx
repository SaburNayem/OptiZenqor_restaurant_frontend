import { AuthPage } from "@/components/auth/auth-page";

export default function Page() {
  return (
    <AuthPage
      title="Reset your password"
      description="Enter your email or phone number to continue with account recovery."
      submitLabel="Send reset link"
      secondaryHref="/verify-otp"
      secondaryLabel="Use OTP instead"
    />
  );
}
