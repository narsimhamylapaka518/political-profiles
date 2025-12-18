import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <img src="/images/logo.png" alt="The Political Profiles" className="h-12 w-auto object-contain" />
                </Link>

                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link href="/india" className="transition-colors hover:text-foreground/80 text-foreground/60">India</Link>
                    <Link href="/leaders" className="transition-colors hover:text-foreground/80 text-foreground/60">Leaders</Link>
                    <Link href="/elections" className="transition-colors hover:text-foreground/80 text-foreground/60">Elections</Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <div className="relative hidden sm:block">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search leaders, states..."
                            className="w-[200px] pl-8 md:w-[300px]"
                        />
                    </div>
                    <Button size="sm" variant="ghost">Login</Button>
                </div>
            </div>
        </header>
    )
}
