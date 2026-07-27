"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { modules } from "@/data/nav";
import {
  Menu,
  X,
  LayoutDashboard,
  Landmark,
  ShieldCheck,
  Building2,
  Briefcase,
  Users,
  LineChart,
  UserCircle,
  MessageSquareHeart,
  HelpCircle,
  CalendarCheck,
} from "lucide-react";

const icons: Record<string, React.ElementType> = {
  "": LayoutDashboard,
  "banking-credit": Landmark,
  "credit-risk": ShieldCheck,
  "corporate-finance": Building2,
  wholesale: Briefcase,
  "private-bank": Users,
  markets: LineChart,
  resume: UserCircle,
  behavioural: MessageSquareHeart,
  questions: HelpCircle,
  "study-plan": CalendarCheck,
};

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 rounded-md bg-[#0a1f3d] text-white p-2 shadow-lg"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 shrink-0 bg-[#0a1f3d] text-slate-200 flex flex-col z-50 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-amber-400 font-semibold uppercase">
              Credit Risk Playbook
            </p>
            <h1 className="text-lg font-serif font-semibold text-white leading-tight mt-1">
              J.P. Morgan
              <br />
              Credit Risk 2026
            </h1>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden text-[#c9b892]">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {modules.map((m) => {
            const href = m.slug ? `/${m.slug}` : "/";
            const active = pathname === href;
            const Icon = icons[m.slug] ?? Landmark;
            return (
              <Link
                key={m.slug || "home"}
                href={href}
                onClick={() => setOpen(false)}
                className={`group flex items-start gap-3 rounded-lg px-3 py-2.5 mb-1 text-base transition-colors ${
                  active
                    ? "bg-[#FBF3DE]/10 text-white"
                    : "text-slate-300 hover:bg-[#FBF3DE]/5 hover:text-white"
                }`}
              >
                <Icon size={17} className={`mt-0.5 shrink-0 ${active ? "text-amber-400" : "text-[#a89872] group-hover:text-amber-400"}`} />
                <span>
                  <span className="block font-medium leading-tight">{m.short}</span>
                  <span className="block text-[11px] text-[#a89872] leading-tight mt-0.5">
                    {m.number !== "00" ? `Part ${m.number}` : "Overview"}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-white/10 text-[11px] text-[#a89872] leading-relaxed">
          Ashish Kumar Bajoria · MBA-IB, IIFT Kolkata
          <br />
          Wholesale &amp; Private Bank Credit Risk — Summer 2026
        </div>
      </aside>
    </>
  );
}
