import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

// Data source for states
const ALL_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
]

export function StatesMapGrid() {
    return (
        <section className="w-full py-12 md:py-24 bg-muted/20">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-center">
                    Explore by State
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 justify-items-center max-w-7xl mx-auto">
                    {ALL_STATES.map((state) => (
                        <Link key={state} href={`/india/states/${state.toLowerCase().replace(/ /g, '-')}`} className="w-full">
                            <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer h-full border-muted-foreground/20">
                                <CardContent className="p-4 flex flex-col items-center gap-4 text-center h-full justify-center">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-orange-100 dark:bg-orange-950/30 rounded-full flex items-center justify-center mb-2">
                                        <span className="text-2xl sm:text-3xl">🗺️</span>
                                    </div>
                                    <div className="font-semibold text-sm sm:text-base leading-tight">
                                        {state}
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
