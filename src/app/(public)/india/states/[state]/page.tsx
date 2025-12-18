import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"
import { StateHeroTabs } from "@/components/state/state-hero-tabs"
import { StateCabinetSidebar } from "@/components/state/state-cabinet"
import { StateArticle } from "@/components/state/state-article"

export default async function StateProfilePage({ params }: { params: Promise<{ state: string }> }) {
    const { state } = await params
    const normalizedState = state.toLowerCase()

    // Check if the state is Telangana or Andhra Pradesh (case-insensitive)
    const isAvailable = normalizedState === "telangana" || normalizedState === "andhra-pradesh"

    // If NOT available, show Under Construction
    if (!isAvailable) {
        return (
            <div className="container mx-auto py-20 px-4 min-h-[60vh] flex flex-col items-center justify-center text-center">
                <Alert className="max-w-2xl border-orange-200 bg-orange-50 dark:bg-orange-950/20 text-orange-800 dark:text-orange-200">
                    <Info className="h-5 w-5" />
                    <AlertTitle className="text-xl font-bold mb-2">Profile Under Development</AlertTitle>
                    <AlertDescription className="text-base">
                        The profile for <span className="font-bold underline decoration-orange-500 decoration-2 underline-offset-4 capitalize">{state.replace(/-/g, ' ')}</span> is currently under development.
                        <br className="my-2" />
                        Comprehensive information will be available by <span className="font-semibold">August 2026</span>.
                    </AlertDescription>
                </Alert>
            </div>
        )
    }

    // IF Available (Telangana/AP), show the new layout
    const displayStateName = state.replace(/-/g, ' ');

    return (
        <div className="flex flex-col min-h-screen">
            {/* 1. Slanted Hero Tabs */}
            <StateHeroTabs />

            {/* 2. Main Content Grid */}
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column: Article Content (70% width on large screens) */}
                    <div className="lg:col-span-8">
                        <StateArticle stateName={displayStateName} />
                    </div>

                    {/* Right Column: Cabinet Sidebar (30% width) */}
                    <div className="lg:col-span-4">
                        <StateCabinetSidebar stateName={displayStateName} />
                    </div>

                </div>
            </div>
        </div>
    )
}
