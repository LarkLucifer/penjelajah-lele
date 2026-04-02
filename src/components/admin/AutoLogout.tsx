"use client";

import { useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

const INACTIVITY_TIMEOUT = 5 * 60 * 1000; // 5 minutes
const ACTIVITY_EVENTS = ["mousemove", "keydown", "scroll", "click", "touchstart"];

export function AutoLogout() {
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const supabase = createClient();

  const handleLogout = useCallback(async () => {
    console.log("AUTO-LOGOUT: 5 min inactivity — signing out.");
    await supabase.auth.signOut();
    router.push("/akses-karyawan");
    router.refresh();
  }, [supabase, router]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(handleLogout, INACTIVITY_TIMEOUT);
  }, [handleLogout]);

  useEffect(() => {
    // Start the initial timer
    resetTimer();

    // Attach activity listeners
    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, resetTimer, { passive: true })
    );

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );
    };
  }, [resetTimer]);

  // This component renders nothing
  return null;
}
