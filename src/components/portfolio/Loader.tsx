import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 700);
    return () => clearTimeout(t);
  }, []);
  if (done) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background">
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <span className="grid place-items-center w-14 h-14 rounded-2xl gradient-bg shadow-glow animate-glow">
          <Sparkles className="w-7 h-7 text-primary-foreground" />
        </span>
        <p className="text-sm font-medium gradient-text">Loading portfolio…</p>
      </div>
    </div>
  );
}
