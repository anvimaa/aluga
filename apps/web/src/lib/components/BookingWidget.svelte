<script lang="ts">
    interface Props {
        price: number;
        rating: number;
        reviewsCount: number;
    }

    let { price, rating, reviewsCount }: Props = $props();

    let checkIn = $state("");
    let checkOut = $state("");
    let guests = $state(1);
</script>

<div
    class="rounded-xl border border-gray-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-900 transition-colors"
>
    <div class="mb-5 flex items-end justify-between">
        <div>
            <span
                class="text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors"
                >{price}€</span
            >
            <span class="text-gray-500 dark:text-gray-400 transition-colors">
                noite</span
            >
        </div>
        <div class="flex items-center gap-1 text-sm">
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
            <span
                class="font-bold text-gray-900 dark:text-gray-100 transition-colors"
                >{rating}</span
            >
            <span class="text-gray-400">({reviewsCount} avaliações)</span>
        </div>
    </div>

    <div class="mb-4 rounded-lg border border-gray-400 overflow-hidden">
        <div class="flex border-b border-gray-400">
            <div class="flex-1 border-r border-gray-400 p-2">
                <label
                    for="check-in-widget"
                    class="block text-[10px] font-bold uppercase text-gray-900 dark:text-gray-100 transition-colors"
                    >Check-in</label
                >
                <input
                    type="date"
                    id="check-in-widget"
                    bind:value={checkIn}
                    class="w-full bg-transparent text-sm text-gray-700 dark:text-gray-300 outline-none"
                    placeholder="Add date"
                />
            </div>
            <div class="flex-1 p-2">
                <label
                    for="check-out-widget"
                    class="block text-[10px] font-bold uppercase text-gray-900 dark:text-gray-100 transition-colors"
                    >Check-out</label
                >
                <input
                    type="date"
                    id="check-out-widget"
                    bind:value={checkOut}
                    class="w-full bg-transparent text-sm text-gray-700 dark:text-gray-300 outline-none"
                    placeholder="Add date"
                />
            </div>
        </div>
        <div class="p-2">
            <label
                for="guests-widget"
                class="block text-[10px] font-bold uppercase text-gray-900 dark:text-gray-100 transition-colors"
                >Hóspedes</label
            >
            <input
                type="number"
                id="guests-widget"
                bind:value={guests}
                min="1"
                class="w-full bg-transparent text-sm text-gray-700 dark:text-gray-300 outline-none"
            />
        </div>
    </div>

    <button
        class="w-full rounded-lg bg-rose-600 py-3 font-bold text-white transition-all hover:bg-rose-700 active:scale-95 shadow-md"
    >
        Reservar
    </button>

    <p class="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
        Ainda não vais ser cobrado
    </p>

    <div
        class="mt-6 flex flex-col gap-3 text-gray-700 dark:text-gray-300 text-sm"
    >
        <div class="flex justify-between">
            <span class="underline">{price}€ x 5 noites</span>
            <span>{price * 5}€</span>
        </div>
        <div class="flex justify-between">
            <span class="underline">Taxa de limpeza</span>
            <span>45€</span>
        </div>
        <div class="flex justify-between">
            <span class="underline">Taxa de serviço Alugua</span>
            <span>85€</span>
        </div>
        <hr class="border-gray-200 dark:border-neutral-700 my-2" />
        <div
            class="flex justify-between font-bold text-gray-900 dark:text-gray-100 text-base"
        >
            <span>Total</span>
            <span>{price * 5 + 45 + 85}€</span>
        </div>
    </div>
</div>
