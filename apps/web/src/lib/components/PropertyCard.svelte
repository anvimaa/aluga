<script lang="ts">
    interface Props {
        id: string;
        title: string;
        location: string;
        price: number;
        rating: number;
        imageUrl: string;
        beds: number;
    }

    let { id, title, location, price, rating, imageUrl, beds }: Props =
        $props();
</script>

<a
    href="/properties/{id}"
    class="group relative flex flex-col gap-2 rounded-xl bg-transparent transition-all hover:cursor-pointer"
>
    <div
        class="relative aspect-20/19 w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-neutral-800"
    >
        <img
            src={imageUrl}
            alt={title}
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button
            class="absolute top-3 right-3 rounded-full p-2 text-white/70 hover:scale-110 hover:text-white transition-all"
        >
            <!-- Heart Icon -->
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="size-6"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
            </svg>
        </button>
    </div>

    <div class="mt-3 flex flex-col gap-1 px-1">
        <div class="flex items-start justify-between gap-2">
            <h3
                class="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 text-base transition-colors"
            >
                {location}
            </h3>
            <div
                class="flex shrink-0 items-center gap-1 text-sm font-medium text-gray-900 dark:text-gray-100 transition-colors"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 text-gray-900 dark:text-gray-100 transition-colors"
                >
                    <path
                        fill-rule="evenodd"
                        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                        clip-rule="evenodd"
                    />
                </svg>
                <span>{rating}</span>
            </div>
        </div>
        <p
            class="text-sm text-gray-500 dark:text-gray-400 line-clamp-1 transition-colors"
        >
            {title}
        </p>
        <p class="text-sm text-gray-500 dark:text-gray-400 transition-colors">
            {beds} camas
        </p>
        <div class="mt-1 flex items-baseline gap-1">
            <span
                class="font-bold text-gray-900 dark:text-gray-100 text-lg transition-colors"
                >{price}€</span
            >
            <span class="text-gray-900 dark:text-gray-100 transition-colors">
                noite</span
            >
        </div>
    </div>
</a>
