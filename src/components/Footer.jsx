import Logo from "./Logo";
import { siteConfig } from "../config/site";

export default function Footer({ copy }) {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-7 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <Logo compact />
          <div>
            <strong className="block text-sm text-white">{siteConfig.brand}</strong>
            <span className="mt-1 block text-xs text-slate-500">{copy.description}</span>
          </div>
        </div>
        <div className="text-xs leading-5 text-slate-600 md:text-right">
          <p>© {new Date().getFullYear()} {siteConfig.company}. {copy.rights}</p>
          <p>{copy.frontend}</p>
        </div>
      </div>
    </footer>
  );
}
