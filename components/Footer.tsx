import { siteConfig } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-rule py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-2 text-xs text-olive">
        <p>Designed and built by Kavya &middot; {siteConfig.location} &middot; 2026</p>
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}</p>
      </div>
    </footer>
  );
}
