"use client";

import { useEffect, useState } from "react";

// Shows the current time in Dhaka. Renders empty on the server to avoid a hydration mismatch.
export function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () =>
      setT(new Intl.DateTimeFormat("en-GB", { timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span className="label">{t ? `Dhaka ${t}` : "Dhaka"}</span>;
}
