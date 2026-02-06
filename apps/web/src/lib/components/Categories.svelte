<script lang="ts">
    const categories = [
        {
            id: "all",
            label: "Todos",
            icon: "M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
        },
        {
            id: "beach",
            label: "Praia",
            icon: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.745 2.555a2.25 2.25 0 010 3.182L15.353 10.133a4.502 4.502 0 001.267 1.096l4.494-4.493a2.25 2.25 0 013.182 0l-4.55 4.55a2.25 2.25 0 01-3.182 0l-4.493-4.494a4.5 4.5 0 00-1.096 1.267L2.555 19.745a2.25 2.25 0 01-3.182 0l4.55-4.55a2.25 2.25 0 010-3.182l4.494 4.493a4.5 4.5 0 001.267-1.096L10.133 15.353l4.55 4.55a2.25 2.25 0 010 3.182l-4.494-4.493a4.503 4.503 0 00-1.096-1.267l4.493-4.494a2.25 2.25 0 013.182 0l4.55 4.55z",
        }, // Simplified
        {
            id: "country",
            label: "Campo",
            icon: "M12.75 3.033c.691.353 1.341.802 1.916 1.325.961.874 1.636 2.051 1.833 3.376.06.403.04.814-.06 1.206a4.501 4.501 0 01-3.69 3.69c-.392.1-.803.12-1.206.06a4.504 4.504 0 01-3.376-1.833 4.495 4.495 0 010-6.19c.573-.523 1.223-.972 1.914-1.325a9.006 9.006 0 013.669 0z",
        }, // Simplified tree
        {
            id: "city",
            label: "Cidade",
            icon: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5M12 6.75h1.5M15 6.75h1.5M9 10.5h1.5M12 10.5h1.5M15 10.5h1.5M9 14.25h1.5M12 14.25h1.5M15 14.25h1.5M9 18h1.5M12 18h1.5M15 18h1.5",
        },
        {
            id: "luxury",
            label: "Luxo",
            icon: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z",
        },
    ];

    let selectedCategory = $state("all");
</script>

<div class="flex w-full gap-4 overflow-x-auto pb-4 scrollbar-hide py-2">
    {#each categories as category (category.id)}
        <button
            onclick={() => (selectedCategory = category.id)}
            class="flex min-w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300
            {selectedCategory === category.id
                ? 'border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-gray-400 dark:hover:border-neutral-600 dark:hover:text-gray-200'}"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-4"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d={category.icon}
                />
            </svg>
            {category.label}
        </button>
    {/each}
</div>
