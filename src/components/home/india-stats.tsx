import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function IndiaStats() {
    return (
        <section className="w-full py-12 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">

                    {/* Left: Brief History / Overview */}
                    <div className="space-y-6">
                        <div className="inline-block rounded-lg bg-orange-100 px-3 py-1 text-sm text-orange-600 dark:bg-orange-950/20">
                            Republic of India
                        </div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                            Largest Democracy in the World
                        </h2>
                        <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            India's history spans millennia, from the Indus Valley Civilization to a modern economic powerhouse.
                            Adopting its Constitution in 1950, it established a sovereign, socialist, secular, and democratic republic.
                        </p>
                        <div className="flex flex-col gap-2 min-[400px]:flex-row">
                            <div className="grid grid-cols-2 gap-4 w-full">
                                <div className="rounded-xl border bg-card text-card-foreground shadow p-4">
                                    <div className="text-2xl font-bold">1947</div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Independence</div>
                                </div>
                                <div className="rounded-xl border bg-card text-card-foreground shadow p-4">
                                    <div className="text-2xl font-bold">1950</div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Republic</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Key Stats */}
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Population</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">1.4B+</div>
                                <p className="text-xs text-muted-foreground">Most populous nation</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">GDP (Nominal)</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">$3.9Tn</div>
                                <p className="text-xs text-muted-foreground">5th largest economy</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">States & UTs</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">28 + 8</div>
                                <p className="text-xs text-muted-foreground">Federal Structure</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Voters</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">968M+</div>
                                <p className="text-xs text-muted-foreground">Registered electorate</p>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </section>
    )
}
