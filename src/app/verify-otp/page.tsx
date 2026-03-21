import { AuthPage } from "@/components/auth/auth-page";

export default function Page() {
  return (
    <AuthPage
      title="Verify OTP"
      description="Enter the verification code sent to your device. This is a placeholder UI ready to connect to your authentication backend."
      submitLabel="Verify code"
      secondaryHref="/login"
      secondaryLabel="Back to login"
      showOtp
    />
  );
}
