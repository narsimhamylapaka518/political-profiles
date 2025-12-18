import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { StatesMapGrid } from "@/components/home/states-map-grid"
import { IndiaStats } from "@/components/home/india-stats"
import { IndiaArticle } from "@/components/home/india-article"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-orange-50 to-blue-50 dark:from-orange-950/20 dark:to-blue-950/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  <span className="text-orange-500">Political</span> <span className="text-blue-700">Profiles</span>
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                  A comprehensive digital encyclopedia of India's leadership, from the Union Government to the Village Panchayat.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <form className="flex space-x-2">
                  <Input className="max-w-lg flex-1" placeholder="Search for leaders, constituencies..." type="search" />
                  <Button type="submit">Search</Button>
                </form>
              </div>
            </div>

            {/* Right Side: Telangana Feature */}
            <div className="flex flex-col items-center lg:items-end space-y-4">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full opacity-50" />
                <img
                  src="/images/telangana-map.png"
                  alt="Map of Telangana"
                  className="relative z-10 w-full h-auto drop-shadow-xl hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="text-center lg:text-right space-y-3 max-w-md">
                <p className="text-sm text-muted-foreground">
                  Discover the youngest state of India, known for its rich culture, historic landmarks, and rapid development.
                </p>
                <a
                  href="/india/states/telangana"
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-700"
                >
                  Explore Telangana ➔
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* India Stats & History */}
      <IndiaStats />

      {/* States Map Grid */}
      <StatesMapGrid />

      {/* Deep Dive Article */}
      <IndiaArticle />

      {/* Features Grid */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Comprehensive Profiles</h3>
              <p className="text-muted-foreground">Detailed political journeys, election history, and performance metrics.</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Hierarchical Data</h3>
              <p className="text-muted-foreground">Navigate from Nation to State, District, Mandal, and Village levels.</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Verified Information</h3>
              <p className="text-muted-foreground">Fact-checked data sources ensuring trust and transparency.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
