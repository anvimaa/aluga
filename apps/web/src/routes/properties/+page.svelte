<script lang="ts">
    import Categories from "@/components/Categories.svelte";
    import PropertyCard from "@/components/PropertyCard.svelte";
    import type { Property } from "@/data";

    let properties: Property[] = $state([]);

    async function getProperties() {
        const response = await fetch("http://localhost:3000/api/properties");
        const data = await response.json();
        properties = data.data as Property[];
    }

    $effect(() => {
        getProperties();
    });
</script>

<div class="container mx-auto px-4 py-8 md:px-6 min-h-screen">
    <div class="mb-8">
        <h1
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 transition-colors"
        >
            Todas as Casas
        </h1>
        <p
            class="mt-2 text-gray-500 dark:text-gray-400 max-w-2xl transition-colors"
        >
            Explora a nossa coleção completa de alojamentos únicos para a tua
            próxima escapadinha.
        </p>
    </div>

    <div class="mb-8 overflow-x-auto">
        <Categories />
    </div>

    <div
        class="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
        {#each properties as property (property.id)}
            <PropertyCard
                title={property.title}
                location={property.location}
                price={property.price}
                rating={property.rating}
                imageUrl={property.imageUrl}
                beds={property.beds}
                id={property.id}
            />
        {/each}
    </div>
</div>
