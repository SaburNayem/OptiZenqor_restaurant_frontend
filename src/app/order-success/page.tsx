import { Suspense } from "react";

import { OrderSuccessPage } from "@/components/order/order-success-page";

export default function Page() {
  return (
    <Suspense>
      <OrderSuccessPage />
    </Suspense>
  );
}
