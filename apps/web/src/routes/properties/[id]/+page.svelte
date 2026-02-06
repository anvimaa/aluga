<script lang="ts">
    import BookingWidget from "../../../components/BookingWidget.svelte";
    import Footer from "../../../components/Footer.svelte";

    let { data } = $props();
    let { property } = data;
</script>

<div class="container mx-auto px-4 py-6 md:px-6 min-h-screen">
    <!-- Title Section -->
    <div class="mb-6">
        <h1
            class="text-2xl font-bold text-gray-900 dark:text-gray-100 md:text-3xl transition-colors"
        >
            {property.title}
        </h1>
        <div
            class="mt-2 flex flex-wrap gap-4 text-sm font-medium text-gray-900 dark:text-gray-200 transition-colors"
        >
            <div class="flex items-center gap-1">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 shrink-0"
                >
                    <path
                        fill-rule="evenodd"
                        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                        clip-rule="evenodd"
                    />
                </svg>
                <span
                    >{property.rating} ·
                    <span class="underline"
                        >{property.reviewsCount} avaliações</span
                    ></span
                >
            </div>
            <span>·</span>
            <span class="underline">{property.location}</span>
        </div>
    </div>

    <!-- Image Grid -->
    <div
        class="relative mb-12 grid h-[400px] gap-2 overflow-hidden rounded-2xl md:grid-cols-4 lg:h-[500px]"
    >
        <div class="col-span-2 h-full md:col-span-2">
            <img
                src={property.imageUrl}
                alt={property.title}
                class="h-full w-full object-cover transition-opacity hover:opacity-90 cursor-pointer"
            />
        </div>
        <div class="hidden grid-cols-1 grid-rows-2 gap-2 md:grid">
            <img
                src={property.images[1] || property.imageUrl}
                alt={property.title}
                class="h-full w-full object-cover transition-opacity hover:opacity-90 cursor-pointer"
            />
            <img
                src={property.images[2] || property.imageUrl}
                alt={property.title}
                class="h-full w-full object-cover transition-opacity hover:opacity-90 cursor-pointer"
            />
        </div>
        <div class="hidden grid-cols-1 grid-rows-2 gap-2 md:grid">
            <img
                src={property.images[3] || property.imageUrl}
                alt={property.title}
                class="h-full w-full object-cover transition-opacity hover:opacity-90 cursor-pointer"
            />
            <img
                src={property.images[1] || property.imageUrl}
                alt={property.title}
                class="h-full w-full object-cover transition-opacity hover:opacity-90 cursor-pointer"
            />
        </div>
        <button
            class="absolute bottom-4 right-4 rounded-lg border border-gray-900 bg-white px-4 py-2 text-sm font-semibold shadow-md hover:bg-gray-100 transition-colors"
        >
            Mostrar todas as fotos
        </button>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <!-- Main Content (Left) -->
        <div class="lg:col-span-2">
            <div
                class="flex items-center justify-between border-b border-gray-200 dark:border-neutral-800 pb-6 mb-6"
            >
                <div>
                    <h2
                        class="text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors"
                    >
                        Casa inteira · Anfitrião: {property.host.name}
                    </h2>
                    <p
                        class="text-gray-500 dark:text-gray-400 mt-1 transition-colors"
                    >
                        {property.guests} hóspedes · {property.beds} camas · {property.baths}
                        casas de banho
                    </p>
                </div>
                <img
                    src={property.host.image}
                    alt={property.host.name}
                    class="h-14 w-14 rounded-full object-cover"
                />
            </div>

            <div
                class="border-b border-gray-200 dark:border-neutral-800 pb-6 mb-6"
            >
                <div class="flex gap-4 mb-6">
                    <div class="text-gray-900 dark:text-gray-100">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="size-6"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                            />
                        </svg>
                    </div>
                    <div>
                        <h3
                            class="font-bold text-gray-900 dark:text-gray-100 transition-colors"
                        >
                            Anfitrião experiente
                        </h3>
                        <p
                            class="text-sm text-gray-500 dark:text-gray-400 transition-colors"
                        >
                            {property.host.name} tem excelentes avaliações de outros
                            hóspedes.
                        </p>
                    </div>
                </div>
                <div class="flex gap-4 mb-6">
                    <div class="text-gray-900 dark:text-gray-100">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="size-6"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                            />
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                            />
                        </svg>
                    </div>
                    <div>
                        <h3
                            class="font-bold text-gray-900 dark:text-gray-100 transition-colors"
                        >
                            Localização fantástica
                        </h3>
                        <p
                            class="text-sm text-gray-500 dark:text-gray-400 transition-colors"
                        >
                            95% dos hóspedes recentes deram 5 estrelas à
                            localização.
                        </p>
                    </div>
                </div>
            </div>

            <div
                class="border-b border-gray-200 dark:border-neutral-800 pb-8 mb-8"
            >
                <p
                    class="text-gray-700 dark:text-gray-300 leading-relaxed transition-colors"
                >
                    {property.description}
                </p>
                <button
                    class="mt-4 font-bold underline text-gray-900 dark:text-gray-100 transition-colors"
                    >Mostrar mais</button
                >
            </div>

            <div
                class="border-b border-gray-200 dark:border-neutral-800 pb-8 mb-8"
            >
                <h2
                    class="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6 transition-colors"
                >
                    O que este lugar oferece
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {#each property.amenities as amenity}
                        <div
                            class="flex items-center gap-3 text-gray-700 dark:text-gray-300 transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                class="size-6"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                                />
                            </svg>
                            {amenity}
                        </div>
                    {/each}
                </div>
            </div>
        </div>

        <!-- Sidebar Widget (Right) -->
        <div class="lg:col-span-1">
            <div class="sticky top-24">
                <BookingWidget
                    price={property.price}
                    rating={property.rating}
                    reviewsCount={property.reviewsCount}
                />
            </div>
        </div>
    </div>
</div>

<Footer />
