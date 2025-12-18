"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function StateCabinetSidebar({ stateName }: { stateName: string }) {
    // Placeholder data - in real app, fetch based on stateName
    return (
        <Card className="h-full border-2 border-muted">
            <CardContent className="p-6 space-y-8">

                {/* State Map & Title */}
                <div className="text-center space-y-4">
                    <div className="relative aspect-square w-3/4 mx-auto">
                        {/* Placeholder for State Map - Dynamic based on state */}
                        <img
                            src={`/images/${stateName.toLowerCase()}-map.png`}
                            alt={`${stateName} Map`}
                            className="object-contain w-full h-full drop-shadow-md"
                            // Fallback to generic if not found (handled by img tag usually or parent)
                            onError={(e) => {
                                e.currentTarget.src = "https://placehold.co/400x400/e2e8f0/1e293b?text=Map";
                            }}
                        />
                    </div>
                    <h2 className="text-2xl font-bold capitalize">{stateName}</h2>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-semibold border-b pb-2">Present Govt Cabinet</h3>

                    {/* CM Profile */}
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16 border-2 border-green-500">
                            <AvatarImage src="https://placehold.co/100x100.png" />
                            <AvatarFallback>CM</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-bold text-lg">Revanth Reddy</div>
                            <div className="text-sm text-muted-foreground">Chief Minister</div>
                        </div>
                    </div>

                    {/* Deputy CM Profile */}
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16 border-2 border-green-500">
                            <AvatarImage src="https://placehold.co/100x100.png" />
                            <AvatarFallback>DCM</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-bold text-lg">Bhatti Vikramarka</div>
                            <div className="text-sm text-muted-foreground">Deputy CM</div>
                        </div>
                    </div>

                    {/* Ministers Grid */}
                    <div>
                        <div className="font-semibold mb-2 text-sm text-muted-foreground">Ministers</div>
                        <div className="flex flex-wrap gap-2">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <Avatar key={i} className="h-10 w-10 border border-muted-foreground/30">
                                    <AvatarFallback className="text-[10px]">Min</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </div>

                    {/* MLA Grid */}
                    <div>
                        <div className="font-semibold mb-2 text-sm text-muted-foreground">MLA's</div>
                        <div className="flex flex-wrap gap-2">
                            {Array.from({ length: 12 }).map((_, i) => (
                                <Avatar key={i} className="h-8 w-8 border border-muted-foreground/20">
                                    <AvatarFallback className="text-[9px]">MLA</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </div>

                    {/* MLC Grid */}
                    <div>
                        <div className="font-semibold mb-2 text-sm text-muted-foreground">MLC's</div>
                        <div className="flex flex-wrap gap-2">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <Avatar key={i} className="h-8 w-8 border border-muted-foreground/20">
                                    <AvatarFallback className="text-[9px]">MLC</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </div>

                </div>

                {/* History Section */}
                <div className="space-y-4 pt-4 border-t">
                    <h3 className="text-xl font-semibold">Previous Govt Cabinet</h3>

                    <div className="space-y-2">
                        <div className="p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                            <div className="font-medium">Govt from 2014-2019</div>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                            <div className="font-medium">Govt from 2009-2014</div>
                        </div>
                    </div>

                    <div className="text-sm text-muted-foreground italic bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded border border-yellow-200 dark:border-yellow-800">
                        This will be a continuation of the previous government cabinet history.
                    </div>
                </div>

            </CardContent>
        </Card>
    )
}
