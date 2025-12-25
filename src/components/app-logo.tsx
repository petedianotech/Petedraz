import { Feather } from "lucide-react";

export function AppLogo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <Feather className="w-6 h-6 text-primary" />
      <h1 className="text-xl font-bold text-primary tracking-tight font-headline">
        Petedraz
      </h1>
    </div>
  );
}
