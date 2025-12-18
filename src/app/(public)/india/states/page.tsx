import Link from "next/link"

export default function StatesPage() {
    return (
        <div className="container py-10">
            <h1 className="text-3xl font-bold mb-6">States & Union Territories</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {/* Placeholder List */}
                {['Telangana', 'Andhra Pradesh', 'Maharashtra', 'Karnataka'].map((state) => (
                    <Link
                        key={state}
                        href={`/india/states/${state.toLowerCase()}`}
                        className="p-4 border rounded-lg hover:bg-muted transition-colors"
                    >
                        {state}
                    </Link>
                ))}
            </div>
        </div>
    )
}
