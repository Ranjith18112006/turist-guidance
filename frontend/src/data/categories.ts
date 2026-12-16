export interface PlaceCategory {
    id: string;
    name: string;
    icon: string;
    title: string;
    sections: {
        title: string;
        items: {
            name: string;
            description?: string;
            subItems?: string[];
            image?: string;
        }[];
    }[];
}

export const categories: PlaceCategory[] = [
    {
        id: "hill-stations",
        name: "Hill Stations & Scenic Destinations",
        icon: "🌄",
        title: "Main Hill Stations",
        sections: [
            {
                title: "Main Hill Stations",
                items: [
                    {
                        name: "Ooty (Nilgiris)",
                        description: "Called the Queen of Hill Stations.",
                        subItems: ["Tea plantations", "Ooty Lake", "Botanical Garden", "Nilgiri Mountain Railway (UNESCO)"],
                        image: "/images/categories/ooty.png"
                    },
                    {
                        name: "Kodaikanal",
                        description: "Famous for its peaceful climate.",
                        subItems: ["Kodai Lake", "Coaker’s Walk", "Pillar Rocks", "Bryant Park"],
                        image: "/images/categories/kodaikanal.png"
                    },
                    {
                        name: "Coonoor",
                        description: "Near Ooty with tea estates.",
                        subItems: ["Sim’s Park", "Lamb’s Rock", "Dolphin’s Nose"],
                        image: "/images/categories/coonoor.png"
                    },
                    {
                        name: "Yercaud (Near Salem)",
                        description: "Quiet hill station in Shevaroy Hills.",
                        subItems: ["Yercaud Lake", "Pagoda Point", "Killiyur Falls"],
                        image: "/images/categories/yercaud.png"
                    }
                ]
            },
            {
                title: "Other scenic places",
                items: [
                    { name: "Valparai", image: "/images/categories/valparai.png" },
                    { name: "Kolli Hills", image: "/images/categories/kolli_hills.png" },
                    { name: "Yelagiri", image: "/images/categories/yelagiri.png" },
                    { name: "Pachamalai", image: "/images/categories/pachamalai.png" },
                    { name: "Anaimalai Hills", image: "/images/categories/anaimalai.png" }
                ]
            }
        ]
    },
    {
        id: "heritage",
        name: "Cultural & Heritage Sites",
        icon: "🏛️",
        title: "Important Heritage Cities",
        sections: [
            {
                title: "Important Heritage Cities",
                items: [
                    {
                        name: "Madurai",
                        description: "Known as “Athens of the East”",
                        subItems: ["Meenakshi Amman Temple", "Thirumalai Nayak Mahal", "Cultural markets"],
                        image: "/images/categories/madurai.png"
                    },
                    {
                        name: "Thanjavur",
                        subItems: ["Brihadeeswarar Temple (UNESCO)", "Tanjore paintings", "Saraswathi Mahal Library"],
                        image: "/images/categories/thanjavur.png"
                    },
                    {
                        name: "Gangaikonda Cholapuram",
                        subItems: ["Famous Chola temple architecture"],
                        image: "/images/categories/gangaikonda.png"
                    },
                    {
                        name: "Kanchipuram",
                        description: "“City of Thousand Temples”",
                        subItems: ["Famous silk sarees"],
                        image: "/images/categories/kanchipuram.png"
                    },
                    {
                        name: "Chettinad (Karaikudi)",
                        subItems: ["Heritage mansions", "Chettinad cuisine"],
                        image: "/images/categories/chettinad.png"
                    }
                ]
            }
        ]
    },
    {
        id: "beaches",
        name: "Coastal & Beach Destinations",
        icon: "🏖️",
        title: "Popular Beach Places",
        sections: [
            {
                title: "Popular Beach Places",
                items: [
                    {
                        name: "Chennai",
                        subItems: ["Marina Beach", "Elliot Beach", "Fort St. George"],
                        image: "/images/categories/chennai.png"
                    },
                    {
                        name: "Mahabalipuram",
                        subItems: ["Shore Temple (UNESCO)", "Pancha Rathas", "Arjuna’s Penance"],
                        image: "/images/categories/mahabalipuram.png"
                    },
                    {
                        name: "Kanyakumari",
                        description: "Southernmost point of India",
                        subItems: ["Vivekananda Rock Memorial", "Sunrise & Sunset view"],
                        image: "/images/categories/kanyakumari.png"
                    },
                    {
                        name: "Pondicherry",
                        subItems: ["French colonial streets", "Auroville", "Promenade Beach"],
                        image: "https://images.unsplash.com/photo-1512411545638-31623b0a2cf8?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Rameshwaram & Dhanushkodi",
                        subItems: ["Ramanathaswamy Temple", "Pamban Bridge", "Ghost town ruins"],
                        image: "https://images.unsplash.com/photo-1589139587425-455b57d5440d?q=80&w=1200&auto=format&fit=crop"
                    }
                ]
            }
        ]
    },
    {
        id: "temples",
        name: "Temples & Pilgrimage Sites",
        icon: "🛕",
        title: "Famous Pilgrimage Places",
        sections: [
            {
                title: "Famous Pilgrimage Places",
                items: [
                    {
                        name: "Srirangam",
                        subItems: ["Sri Ranganathaswamy Temple", "One of the largest temples in the world"],
                        image: "https://images.unsplash.com/photo-1614078440787-8a0a65345bd6?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Trichy",
                        subItems: ["Rockfort Temple", "Jambukeshwar Temple", "Ucchi Pillayar Temple"],
                        image: "https://images.unsplash.com/photo-1611082596486-d25081c7fde6?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Thiruvannamalai",
                        subItems: ["Arunachaleswarar Temple", "Girivalam pilgrimage"],
                        image: "https://images.unsplash.com/photo-1588636906232-a1f9a0c0ad52?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Velankanni",
                        subItems: ["Famous Christian pilgrimage church"],
                        image: "https://images.unsplash.com/photo-1548625361-b5deb01d67af?q=80&w=1200&auto=format&fit=crop"
                    }
                ]
            }
        ]
    },
    {
        id: "wildlife",
        name: "Wildlife & Adventure Spots",
        icon: "🌿",
        title: "Adventure & Nature",
        sections: [
            {
                title: "Adventure & Nature",
                items: [
                    {
                        name: "Mudumalai National Park",
                        description: "Wildlife safari (elephants, tigers)",
                        image: "https://images.unsplash.com/photo-1543372864-4e78ab62e151?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Hogenakkal Falls",
                        description: "“Smoking Rocks”, coracle boat rides",
                        image: "https://images.unsplash.com/photo-1505322894589-9e88bf9ecfc5?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Courtallam Falls",
                        description: "Called Spa of South India",
                        image: "https://images.unsplash.com/photo-1432405972618-c600f4f71d28?q=80&w=1200&auto=format&fit=crop"
                    },
                    {
                        name: "Topslip / Anamalai Tiger Reserve",
                        description: "Forest trekking & wildlife",
                        image: "https://images.unsplash.com/photo-1564056086337-37ed1ebcd13c?q=80&w=1200&auto=format&fit=crop"
                    }
                ]
            }
        ]
    }
];
