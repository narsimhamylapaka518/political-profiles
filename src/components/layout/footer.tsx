export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container mx-auto py-10 px-4 md:flex md:justify-between">
                <div className="mb-6 md:mb-0">
                    <h3 className="text-lg font-bold">Political Profiles Platform</h3>
                    <p className="text-sm text-muted-foreground mt-2 max-w-xs">
                        A Wikipedia-style digital archive of India's political and administrative ecosystem.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                    <div>
                        <h4 className="font-medium mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>States</li>
                            <li>Leaders</li>
                            <li>Districts</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Privacy Policy</li>
                            <li>Terms of Usage</li>
                            <li>Data Sources</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="border-t py-6 text-center text-sm text-muted-foreground" suppressHydrationWarning>
                &copy; {new Date().getFullYear()} India Governance Profile. All rights reserved.
            </div>
        </footer>
    )
}
