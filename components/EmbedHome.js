"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isEmbedded } from "@/lib/googleAuth";

// Inside the psych portal, Psych Hero always starts on the home page, even if the
// portal's link points to another page. Moving around afterwards works as usual.
export default function EmbedHome() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fromOwnPage = document.referrer.startsWith(window.location.origin + "/");
    if (isEmbedded() && !fromOwnPage && pathname !== "/") router.replace("/");
    // Only on first load, not on later page changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
