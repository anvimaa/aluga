<script lang="ts">
    let location = $state("");
    let checkIn = $state("");
    let checkOut = $state("");
    let guests = $state(1);

    function handleSearch() {
        console.log("Searching for:", { location, checkIn, checkOut, guests });
        // Implement search logic here
    }
</script>

<div class="relative h-[600px] w-full overflow-hidden bg-gray-900 text-white">
    <!-- Background Image (Placeholder) - using a nice gradient/placeholder for now -->
    <div
        class="absolute inset-0 bg-linear-to-r from-blue-900 to-indigo-900 opacity-90"
    >
        <!-- You could add an actual <img> here later -->
    </div>

    <div
        class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40"
    ></div>

    <div
        class="container mx-auto flex h-full flex-col items-center justify-center px-4 text-center relative z-10"
    >
        <h1
            class="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl"
        >
            Encontra a tua próxima <br class="hidden md:block" /> estadia de sonho.
        </h1>
        <p class="mb-10 text-lg text-gray-200 md:text-xl max-w-2xl">
            Descobre casas incríveis para alugar em todo o país. Desde
            apartamentos na cidade a casas de campo tranquilas.
        </p>

        <!-- Search Bar -->
        <div
            class="flex flex-col w-full max-w-4xl gap-2 rounded-2xl bg-white dark:bg-neutral-800 p-2 text-gray-800 dark:text-gray-100 shadow-xl md:flex-row md:items-center md:gap-0 transition-colors"
        >
            <div
                class="flex-1 px-4 py-2 md:border-r md:border-gray-200 dark:md:border-neutral-700"
            >
                <label
                    for="location"
                    class="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 text-left transition-colors"
                    >Onde</label
                >
                <input
                    type="text"
                    id="location"
                    placeholder="Explorar destinos"
                    bind:value={location}
                    class="w-full bg-transparent p-1 text-gray-900 dark:text-gray-100 outline-none placeholder:text-gray-400 transition-colors"
                />
            </div>

            <div
                class="flex-1 px-4 py-2 md:border-r md:border-gray-200 dark:md:border-neutral-700"
            >
                <label
                    for="check-in"
                    class="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 text-left transition-colors"
                    >Check-in</label
                >
                <input
                    type="date"
                    id="check-in"
                    bind:value={checkIn}
                    class="w-full bg-transparent p-1 text-gray-900 dark:text-gray-100 outline-none placeholder:text-gray-400 transition-colors"
                />
            </div>

            <div
                class="flex-1 px-4 py-2 md:border-r md:border-gray-200 dark:md:border-neutral-700"
            >
                <label
                    for="check-out"
                    class="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 text-left transition-colors"
                    >Check-out</label
                >
                <input
                    type="date"
                    id="check-out"
                    bind:value={checkOut}
                    class="w-full bg-transparent p-1 text-gray-900 dark:text-gray-100 outline-none placeholder:text-gray-400 transition-colors"
                />
            </div>

            <div class="flex-1 px-4 py-2">
                <label
                    for="guests"
                    class="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 text-left transition-colors"
                    >Hóspedes</label
                >
                <input
                    type="number"
                    id="guests"
                    min="1"
                    bind:value={guests}
                    class="w-full bg-transparent p-1 text-gray-900 dark:text-gray-100 outline-none placeholder:text-gray-400 transition-colors"
                />
            </div>

            <button
                onclick={handleSearch}
                class="m-1 rounded-xl bg-rose-600 px-8 py-3 font-bold text-white transition-all hover:bg-rose-700 active:scale-95 md:h-full md:py-0"
            >
                Pesquisar
            </button>
        </div>
    </div>
</div>
