import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../prisma/generated/client";

const adapter = new PrismaLibSql({
    url: "file:../../local.db",
});

const prisma = new PrismaClient({ adapter });

const PROPERTIES_DATA = [
    {
        title: "Villa Mar Azul com Piscina Infinita",
        location: "Cascais, Lisboa",
        price: 450,
        rating: 4.98,
        reviewsCount: 124,
        imageUrl:
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
        ],
        beds: 4,
        baths: 3,
        guests: 8,
        description:
            "Desfrute de vistas deslumbrantes sobre o Oceano Atlântico nesta villa de luxo contemporânea. Com piscina infinita aquecida, terraço espaçoso e interiores de design, é o refúgio perfeito para férias em família ou com amigos. Localizada a poucos minutos das melhores praias do Guincho e do centro histórico de Cascais.",
        amenities: [
            "Wifi",
            "Piscina",
            "Ar condicionado",
            "Cozinha equipada",
            "Estacionamento gratuito",
            "Vista mar",
            "Jardim",
            "Churrasqueira",
        ],
        host: {
            name: "Maria Silva",
            image:
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
            joined: "Jan 2019",
        },
        category: "luxury",
    },
    {
        title: "Apartamento Downtown River View",
        location: "Ribeira, Porto",
        price: 135,
        rating: 4.92,
        reviewsCount: 86,
        imageUrl:
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1974&auto=format&fit=crop",
        ],
        beds: 2,
        baths: 1,
        guests: 4,
        description:
            "Apartamento encantador no coração da Ribeira, com varanda e vista direta para o Rio Douro. Recentemente renovado mantendo a traça original, oferece todo o conforto moderno a passos dos principais monumentos e caves de vinho do Porto.",
        amenities: [
            "Wifi",
            "Varanda",
            "Vista rio",
            "Máquina de café",
            "TV Smart",
            "Secador de cabelo",
        ],
        host: {
            name: "João Santos",
            image:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
            joined: "Mar 2020",
        },
        category: "city",
    },
    {
        title: "Retiro na Serra do Gerês",
        location: "Vieira do Minho, Braga",
        price: 180,
        rating: 4.95,
        reviewsCount: 42,
        imageUrl:
            "https://images.unsplash.com/photo-1518780664697-55e3ad913db3?q=80&w=1965&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1518780664697-55e3ad913db3?q=80&w=1965&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?q=80&w=2074&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop",
        ],
        beds: 3,
        baths: 2,
        guests: 6,
        description:
            "Casa de pedra tradicional totalmente recuperada, inserida em plena natureza com vistas panorâmicas sobre a barragem da Caniçada. O local ideal para desligar da rotina, fazer caminhadas e desfrutar do ar puro da serra.",
        amenities: [
            "Lareira",
            "Jardim",
            "Caminhadas",
            "Wifi",
            "Estacionamento",
            "Adequado para animais",
        ],
        host: {
            name: "Ana & Pedro",
            image:
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
            joined: "Nov 2021",
        },
        category: "country",
    },
    {
        title: "Alojamento Local Ocean Breeze",
        location: "Lagos, Algarve",
        price: 320,
        rating: 4.85,
        reviewsCount: 65,
        imageUrl:
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1473186578169-28f89b97eecd?q=80&w=2070&auto=format&fit=crop",
        ],
        beds: 5,
        baths: 4,
        guests: 10,
        description:
            "Vivenda espaçosa com piscina privada e jardim tropical, situada numa zona tranquila de Lagos mas perto da agitação da cidade e das praias. Ideal para grandes famílias ou grupos de amigos.",
        amenities: [
            "Piscina privada",
            "Wifi",
            "Ar condicionado",
            "Churrasqueira",
            "Garagem",
            "Lavandaria",
        ],
        host: {
            name: "Carlos Mendes",
            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
            joined: "Mai 2018",
        },
        category: "beach",
    },
    {
        title: "Loft Artístico no Chiado",
        location: "Chiado, Lisboa",
        price: 195,
        rating: 4.88,
        reviewsCount: 94,
        imageUrl:
            "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop",
        ],
        beds: 1,
        baths: 1,
        guests: 2,
        description:
            "Loft open-space com pé direito alto e decoração industrial-chic. Situado num edifício histórico recuperado no bairro mais elegante de Lisboa. Rodeado de livrarias, teatros, cafés e lojas de design.",
        amenities: [
            "Wifi rápido",
            "Espaço de trabalho",
            "Elevador",
            "TV Cabo",
            "Cozinha completa",
        ],
        host: {
            name: "Sofia Costa",
            image:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
            joined: "Set 2019",
        },
        category: "city",
    },
    {
        title: "Eco-Cabin Madeira Sunset",
        location: "Ponta do Sol, Madeira",
        price: 210,
        rating: 4.99,
        reviewsCount: 58,
        imageUrl:
            "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1974&auto=format&fit=crop",
        ],
        beds: 2,
        baths: 1,
        guests: 3,
        description:
            "Cabana ecológica construída com materiais sustentáveis, suspensa sobre a falésia com vista infinita para o mar. O melhor pôr do sol da ilha, num ambiente de total privacidade e comunhão com a natureza.",
        amenities: [
            "Vista mar",
            "Jardim biológico",
            "Wifi",
            "Rede de descanso",
            "Pequeno-almoço incluído",
        ],
        host: {
            name: "Miguel & Joana",
            image:
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
            joined: "Jul 2022",
        },
        category: "country",
    },
];

async function seed() {
    console.log("🌱 Seeding database...");

    // Clear existing data
    await prisma.property.deleteMany();
    await prisma.host.deleteMany();

    console.log("✅ Cleared existing data");

    // Create properties with hosts
    for (const propertyData of PROPERTIES_DATA) {
        const { host: hostData, ...property } = propertyData;

        // Create host
        const host = await prisma.host.create({
            data: hostData,
        });

        // Create property
        await prisma.property.create({
            data: {
                ...property,
                images: JSON.stringify(property.images),
                amenities: JSON.stringify(property.amenities),
                hostId: host.id,
            },
        });

        console.log(`✅ Created property: ${property.title}`);
    }

    console.log("🎉 Seeding completed!");
}

seed()
    .catch((error) => {
        console.error("❌ Seeding failed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
