import { Badge } from "@/components/ui/badge"

interface Section {
    id: string;
    title: string;
    content: string;
    image: string;
    subsections?: { title: string; content: string }[];
}

const SECTIONS: Section[] = [
    {
        id: "etymology",
        title: "Etymology",
        content: "The name 'India' is derived from the River Indus, the valleys around which were the home of the early settlers. The Aryan worshippers referred to the river Indus as the Sindhu. The Persian invaders converted it into Hindu. The name 'Hindustan' combines Sindhu and Hindu and thus refers to the land of the Hindus. The Constitution of India recognizes both 'India' and 'Bharat' as the official names.",
        image: "https://placehold.co/800x400/e2e8f0/1e293b?text=Etymology"
    },
    {
        id: "history",
        title: "History",
        content: "India's history is a tapestry of ancient civilizations, vast empires, and cultural synthesis.",
        image: "https://placehold.co/800x400/fff7ed/9a3412?text=History+of+India",
        subsections: [
            {
                title: "Medieval India",
                content: "Spanning from the 6th to the 16th century, Medieval India witnessed the rise of regional kingdoms like the Cholas, Rashtrakutas, and Palas. This era marked the arrival of Islam, leading to the Delhi Sultanate. It was a period of rich cultural exchange, architectural marvels like the Qutub Minar, and the Bhakti and Sufi movements which reshaped the spiritual landscape."
            },
            {
                title: "Early Modern India",
                content: "The early modern period (c. 1526–1858) began with the Mughal Empire, which consolidated most of the subcontinent. Known for administrative centralization, economic prosperity, and artistic zenith (Taj Mahal), this era also saw the rise of the Maratha Empire and the arrival of European trading companies."
            },
            {
                title: "Modern India",
                content: "Defining the 19th and 20th centuries, this period covers British colonial rule, the socio-religious reform movements, and the Indian Independence Movement led by Mahatma Gandhi. Post-1947, India emerged as a sovereign democratic republic, navigating partition, economic liberalization, and becoming a global power."
            }
        ]
    },
    {
        id: "geography",
        title: "Geography",
        content: "India is the seventh-largest country by area, sitting on the Indian Plate. It is bounded by the Indian Ocean on the south, the Arabian Sea on the southwest, and the Bay of Bengal on the southeast. The country comprises the Himalayas in the north, the Indo-Gangetic Plain, the Thar Desert in the west, and the Deccan Plateau in the south.",
        image: "https://placehold.co/800x400/f0fdf4/166534?text=Geography"
    },
    {
        id: "climate",
        title: "Climate",
        content: "India's climate is strongly influenced by the Himalayas and the Thar Desert. The Himalayas prevent cold Central Asian katabatic winds from blowing in, keeping the bulk of the Indian subcontinent warmer than most locations at similar latitudes. The Thar Desert plays a crucial role in attracting the moisture-laden south-west summer monsoon winds that provide most of India's rainfall.",
        image: "https://placehold.co/800x400/0ea5e9/ffffff?text=Climate"
    },
    {
        id: "biodiversity",
        title: "Biodiversity",
        content: "India is a megadiverse country, hosting four biodiversity hotspots: the Himalayas, the Western Ghats, the Indo-Burma region, and Sundaland. It is home to 8.6% of all recorded species, including the Bengal tiger, Indian elephant, rhinoceros, and a vast variety of flora and avifauna.",
        image: "https://placehold.co/800x400/ecfccb/3f6212?text=Biodiversity"
    },
    {
        id: "politics",
        title: "Government and Politics",
        content: "India is the world's largest democracy and a federal parliamentary republic. The President is the head of state, while the Prime Minister is the head of government. The Parliament is bicameral, composed of the Rajya Sabha (Council of States) and the Lok Sabha (House of the People). The judiciary is independent, led by the Supreme Court.",
        image: "https://placehold.co/800x400/eff6ff/1e40af?text=Government"
    },
    {
        id: "administrative",
        title: "Administrative Divisions",
        content: "The Republic of India is a federation of 28 states and 8 union territories. States and union territories are further subdivided into districts and smaller administrative divisions. The states have their own elected governments, while union territories are governed directly by the Union Government (except Delhi, J&K, and Puducherry which have partial statehood).",
        image: "https://placehold.co/800x400/f8fafc/475569?text=Administrative+Divisions"
    },
    {
        id: "economy",
        title: "Economy",
        content: "India has the world's fifth-largest economy by nominal GDP and the third-largest by purchasing power parity (PPP). Following market-based economic reforms in 1991, India became one of the fastest-growing major economies. It is a newly industrialized country with a large workforce and a rising middle class.",
        image: "https://placehold.co/800x400/fefce8/854d0e?text=Economy"
    },
    {
        id: "industries",
        title: "Industries",
        content: "Key industries driving India's growth include Information Technology (IT) and Business Process Outsourcing (BPO), Telecommunications, Textiles, Chemicals, Food Processing, Steel, Transport Equipment, Cement, Mining, and Pharmaceuticals. India is also a major exporter of software services and generic drugs.",
        image: "https://placehold.co/800x400/e5e7eb/374151?text=Industries"
    },
    {
        id: "demographics",
        title: "Demographics",
        content: "With over 1.4 billion people, India is the most populous country globally. It is remarkably diverse, containing thousands of ethnic groups and tribes. The country has a young population, with more than 50% of its population below the age of 25 and more than 65% below the age of 35.",
        image: "https://placehold.co/800x400/fdf2f8/9d174d?text=Demographics"
    },
    {
        id: "languages",
        title: "Languages",
        content: "India is linguistically diverse, with 447 native languages. The Constitution recognizes 22 scheduled languages. Hindi and English are the official languages of the Union Government. Major languages include Bengali, Telugu, Marathi, Tamil, Urdu, and Kannada.",
        image: "https://placehold.co/800x400/f3e8ff/6b21a8?text=Languages"
    },
    {
        id: "religions",
        title: "Religions",
        content: "India is the birthplace of four of the world's major religions: Hinduism, Buddhism, Jainism, and Sikhism. It is home strictly to the third-largest Muslim population in the world. Secularism is enshrined in the Constitution, ensuring freedom of religion for all citizens.",
        image: "https://placehold.co/800x400/fff7ed/ea580c?text=Religions"
    },
    {
        id: "education",
        title: "Education",
        content: "The education system in India is one of the largest in the world. It follows the 10+2 system, followed by higher education. Institutes like the IITs, IIMs, and AIIMS are globally renowned. The Right to Education Act makes education a fundamental right for children aged 6 to 14.",
        image: "https://placehold.co/800x400/f0f9ff/0369a1?text=Education"
    },
    {
        id: "health",
        title: "Health",
        content: "Healthcare in India is a mix of public and private sectors. While the private sector provides the majority of secondary and tertiary care, the government runs a vast network of primary health centers. India is also a global hub for medical tourism and 'pharmacy to the world'.",
        image: "https://placehold.co/800x400/fef2f2/991b1b?text=Health"
    },
    {
        id: "culture",
        title: "Culture",
        content: "Indian culture is a blend of several cultures, spanning millennia. It is characterized by its philosophy, festivals (Diwali, Holi, Eid, Christmas), family values, and traditions. The concept of 'Atithi Devo Bhava' (Guest is God) represents Indian hospitality.",
        image: "https://placehold.co/800x400/fff1f2/9f1239?text=Culture"
    },
    {
        id: "visual-art",
        title: "Visual Art",
        content: "Indian art history ranges from ancient rock paintings (Bhimbetka) to the intricate frescoes of Ajanta and Ellora, Mughal miniatures, and the distinct styles of Rajput and Pahari painting. Modern Indian art blends traditional themes with contemporary techniques.",
        image: "https://placehold.co/800x400/f5f3ff/5b21b6?text=Visual+Art"
    },
    {
        id: "mathematics",
        title: "Mathematics",
        content: "Ancient India made significant contributions to mathematics, including the invention of the decimal system, the concept of zero (Aryabhata), and advances in trigonometry and algebra. The Kerala School of Astronomy and Mathematics identified infinite series expansions for trigonometric functions.",
        image: "https://placehold.co/800x400/fffbeb/b45309?text=Mathematics"
    },
    {
        id: "music",
        title: "Music",
        content: "Indian classical music is divided into two major traditions: Hindustani (North India) and Carnatic (South India). Both are monophonic and based on Raga (melodic framework) and Tala (rhythmic cycle). Folk music varies greatly by region, reflecting the local culture.",
        image: "https://placehold.co/800x400/ecfeff/0e7490?text=Music"
    },
    {
        id: "dance",
        title: "Dance",
        content: "India has eight classical dance forms recognized by the Sangeet Natak Akademi: Bharatanatyam, Kathak, Kuchipudi, Odissi, Kathakali, Sattriya, Manipuri, and Mohiniyattam. These dances recount mythology and spiritual themes through intricate footwork and gestures.",
        image: "https://placehold.co/800x400/fce7f3/db2777?text=Dance"
    },
    {
        id: "clothing",
        title: "Clothing",
        content: "Traditional clothing varies by region. For women, the Saree and Salwar Kameez are common, while men traditionally wear Kurta, Dhoti, or Sherwani. Indian textiles, known for their embroidery (Zari, Chikankari) and fabrics (Silk, Khadi), are world-famous.",
        image: "https://placehold.co/800x400/fae8ff/a21caf?text=Clothing"
    },
    {
        id: "cuisine",
        title: "Cuisine",
        content: "Indian cuisine is renowned for its extensive use of spices, herbs, and vegetables. It varies from the tandoori dishes of the north to the rice-based coconut curries of the south. It is also famous for its wide variety of sweets and street food (Chaat).",
        image: "https://placehold.co/800x400/fff7ed/c2410c?text=Cuisine"
    },
    {
        id: "sports",
        title: "Sports",
        content: "Cricket is the most popular sport in India. Field Hockey is the national sport (de facto), with a glorious Olympic history. Other popular sports include Football, Badminton, Kabaddi (indigenous), and Chess (originated in India as Chaturanga).",
        image: "https://placehold.co/800x400/f0fdfa/115e59?text=Sports"
    }
]

export function IndiaArticle() {
    return (
        <section className="w-full py-12 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                <div className="space-y-4 text-center mb-16">
                    <Badge variant="outline" className="px-4 py-1 text-base">Encyclopedia</Badge>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Knowing India</h2>
                    <p className="text-muted-foreground max-w-[800px] mx-auto text-lg">
                        An in-depth look at the diverse facets of the nation.
                    </p>
                </div>

                <div className="space-y-20">
                    {SECTIONS.map((section, index) => (
                        <div key={section.id} id={section.id} className={`grid gap-8 lg:grid-cols-2 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>

                            {/* Image Block */}
                            <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                                <div className="relative overflow-hidden rounded-xl shadow-xl aspect-video bg-muted group">
                                    <img
                                        src={section.image}
                                        alt={section.title}
                                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                                </div>
                            </div>

                            {/* Text Block */}
                            <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                    <div className="h-8 w-1 bg-gradient-to-b from-orange-500 to-green-500 rounded-full"></div>
                                    {section.title}
                                </h3>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                    {section.content}
                                </p>

                                {section.subsections && (
                                    <div className="space-y-6 mt-6 pl-4 border-l-2 border-primary/20">
                                        {section.subsections.map((sub) => (
                                            <div key={sub.title}>
                                                <h4 className="font-semibold text-foreground text-base mb-1">{sub.title}</h4>
                                                <p className="text-sm text-muted-foreground leading-relaxed">{sub.content}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
