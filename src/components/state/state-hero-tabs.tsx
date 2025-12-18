import Link from "next/link";
import { cn } from "@/lib/utils";

interface TabItem {
    label: string;
    color: string;
    href: string;
}

const TABS: TabItem[] = [
    { label: "History", color: "bg-pink-400", href: "#history" },
    { label: "Culture", color: "bg-amber-600", href: "#culture" },
    { label: "Developments", color: "bg-blue-600", href: "#developments" },
    { label: "Infra", color: "bg-indigo-900", href: "#infra" },
];

export function StateHeroTabs() {
    return (
        <div className="w-full h-32 md:h-40 flex overflow-hidden text-white font-bold text-lg md:text-2xl uppercase tracking-wide">
            {TABS.map((tab, index) => (
                <Link
                    key={tab.label}
                    href={tab.href}
                    className={cn(
                        "relative flex-1 flex items-center justify-center transition-all hover:flex-[1.2] group",
                        tab.color,
                        // Add skew effect separators (visual trickery) - simplified for now with borders or skew
                        index !== 0 ? "-ml-8 md:-ml-12" : "",
                        "skew-x-[-15deg] transform origin-bottom"
                    )}
                    style={{ zIndex: index }}
                >
                    {/* Un-skew text */}
                    <span className="skew-x-[15deg] drop-shadow-md group-hover:scale-110 transition-transform block px-4 text-center">
                        {tab.label}
                    </span>
                </Link>
            ))}
            {/* Fix edges to cover the empty triangles caused by skew if needed, 
          but simpler to let the parent container clip overflow. */}
        </div>
    );
}
