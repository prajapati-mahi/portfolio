import { siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center space-y-2">
        <h1 className="font-editorial text-5xl">{siteConfig.name}</h1>
        <p className="text-sm text-[var(--text-muted)]">{siteConfig.roleLine}</p>
      </div>
    </main>
  );
}
