import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";

import { AccountNav } from "@/components/account/account-nav";
import { AccountOverview } from "@/components/account/account-overview";
import {
  AddressesSection,
  FavoritesSection,
  HelpSection,
  NotificationsSection,
  OrdersSection,
  PaymentMethodsSection,
  SettingsSection,
} from "@/components/account/account-sections";
import { AuthPage } from "@/components/auth/auth-page";
import { BranchesPage } from "@/components/branches/branches-page";
import { CartPage } from "@/components/cart/cart-page";
import { CheckoutPage } from "@/components/checkout/checkout-page";
import { HomePage } from "@/components/home/home-page";
import { AppShell } from "@/components/layout/app-shell";
import { OffersPage } from "@/components/offers/offers-page";
import { OrderSuccessPage } from "@/components/order/order-success-page";
import { OrderTrackingPage } from "@/components/order/order-tracking-page";
import { AppStateProvider } from "@/components/providers/app-state-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { MenuPage } from "@/components/menu/menu-page";

function AccountLayout() {
  return (
    <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
      <AccountNav />
      <div>
        <Outlet />
      </div>
    </div>
  );
}

function PrivacyPage() {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Legal</p>
      <h1 className="mt-4 font-serif text-4xl text-ink">Privacy Policy</h1>
      <p className="mt-6 max-w-3xl text-sm leading-8 text-stone-600">
        This placeholder privacy page is ready for your final production policy text,
        covering customer profiles, payment handling, order activity, branch selection data,
        and communication preferences.
      </p>
    </section>
  );
}

function TermsPage() {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Legal</p>
      <h1 className="mt-4 font-serif text-4xl text-ink">Terms & Conditions</h1>
      <p className="mt-6 max-w-3xl text-sm leading-8 text-stone-600">
        This page can be replaced with your final legal copy for ordering terms,
        branch availability, delivery conditions, pricing, and promotions.
      </p>
    </section>
  );
}

function RefundPage() {
  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Legal</p>
      <h1 className="mt-4 font-serif text-4xl text-ink">Refund Policy</h1>
      <p className="mt-6 max-w-3xl text-sm leading-8 text-stone-600">
        This refund policy placeholder is prepared for your production refund,
        cancellation, and branch-specific service terms.
      </p>
    </section>
  );
}

function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you are looking for does not exist in this React app route map."
      actionLabel="Go home"
      actionHref="/"
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppStateProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success" element={<OrderSuccessPage />} />
            <Route path="/track-order" element={<OrderTrackingPage />} />
            <Route
              path="/login"
              element={
                <AuthPage
                  title="Welcome back"
                  description="Sign in to access saved addresses, favorites, branch preferences, and order history."
                  submitLabel="Log in"
                  secondaryHref="/forgot-password"
                  secondaryLabel="Forgot password?"
                />
              }
            />
            <Route
              path="/signup"
              element={
                <AuthPage
                  title="Create your account"
                  description="Join OptiZenqor Restaurant to save branch preferences, reorder favorites, and checkout faster."
                  submitLabel="Create account"
                  secondaryHref="/login"
                  secondaryLabel="Already have an account?"
                />
              }
            />
            <Route
              path="/forgot-password"
              element={
                <AuthPage
                  title="Reset your password"
                  description="Enter your email or phone number to continue with account recovery."
                  submitLabel="Send reset link"
                  secondaryHref="/verify-otp"
                  secondaryLabel="Use OTP instead"
                />
              }
            />
            <Route
              path="/verify-otp"
              element={
                <AuthPage
                  title="Verify OTP"
                  description="Enter the verification code sent to your device. This is a placeholder UI ready to connect to your authentication backend."
                  submitLabel="Verify code"
                  secondaryHref="/login"
                  secondaryLabel="Back to login"
                  showOtp
                />
              }
            />
            <Route path="/legal/privacy" element={<PrivacyPage />} />
            <Route path="/legal/terms" element={<TermsPage />} />
            <Route path="/legal/refund" element={<RefundPage />} />
            <Route path="/account" element={<AccountLayout />}>
              <Route index element={<AccountOverview />} />
              <Route path="addresses" element={<AddressesSection />} />
              <Route path="payment-methods" element={<PaymentMethodsSection />} />
              <Route path="favorites" element={<FavoritesSection />} />
              <Route path="orders" element={<OrdersSection />} />
              <Route path="notifications" element={<NotificationsSection />} />
              <Route path="settings" element={<SettingsSection />} />
              <Route path="help" element={<HelpSection />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppShell>
      </AppStateProvider>
    </BrowserRouter>
  );
}