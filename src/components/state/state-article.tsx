import { Separator } from "@/components/ui/separator"

const ARTICLE_SECTIONS = [
    "Administrative divisions",
    "Constituencies",
    "Municipalities/Corporations",
    "Economy",
    "Etymology",
    "History",
    "Early history",
    "Medieval period",
    "Modern period",
    "Geography",
    "Demographics",
    "Culture",
    "Education",
    "Sports",
    "See also",
    "References"
]

export function StateArticle({ stateName }: { stateName: string }) {
    return (
        <div className="space-y-8 p-4 md:p-6 bg-background rounded-lg border">
            <h2 className="text-3xl font-bold border-b pb-4">{stateName} Article</h2>

            <div className="space-y-12">
                {/* Administrative Divisions */}
                <section id="administrative-divisions" className="space-y-4">
                    <h3 className="text-2xl font-bold">Administrative divisions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-muted/30 p-4 rounded-md">
                        <div className="font-semibold">Districts</div>
                        <div className="font-semibold">Headquarters</div>
                        <div className="font-semibold">Number of Revenue</div>
                        {/* Placeholder Table Data */}
                        <div className="col-span-full text-center py-4 text-muted-foreground border-t border-dashed">
                            Detailed data table will be populated here.
                        </div>
                    </div>
                </section>

                {/* Constituencies */}
                <section id="constituencies" className="space-y-4">
                    <h3 className="text-2xl font-bold">Constituencies</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-muted/30 p-4 rounded-md">
                        <div className="font-semibold">Constituencies</div>
                        <div className="font-semibold">Headquarters</div>
                        <div className="font-semibold">Number of Revenue</div>
                        <div className="col-span-full text-center py-4 text-muted-foreground border-t border-dashed">
                            Detailed data table will be populated here.
                        </div>
                    </div>
                </section>

                {/* Economy */}
                <section id="economy" className="space-y-4">
                    <h3 className="text-2xl font-bold">Economy</h3>
                    <div className="pl-6 space-y-2 border-l-4 border-amber-500">
                        <h4 className="text-lg font-semibold">Agriculture</h4>
                        <p className="text-muted-foreground">Rice is the major food crop and staple food of the state...</p>

                        <h4 className="text-lg font-semibold mt-4">Industries</h4>
                        <p className="text-muted-foreground">Telangana is a hub for IT, Pharmaceuticals, and Seed production...</p>

                        <h4 className="text-lg font-semibold mt-4">Tourism, Media, Infrastructure</h4>
                        <p className="text-muted-foreground">Hyderabad is a global city with world-class infrastructure...</p>
                    </div>
                </section>

                {/* Other Sections Loop */}
                {ARTICLE_SECTIONS.slice(4).map((section) => (
                    <section key={section} id={section.toLowerCase().replace(/ /g, '-')} className="space-y-4">
                        <h3 className="text-2xl font-bold">{section}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Detailed content for <span className="font-semibold">{section}</span> regarding {stateName} will be populated here. This section covers all significant aspects including historical data, current status, and future projections.
                        </p>
                        <Separator />
                    </section>
                ))}

            </div>
        </div>
    )
}
