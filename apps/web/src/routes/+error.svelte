<script lang="ts">
    import { page } from "$app/state";

    let status = $derived(page.status);
    let message = $derived(
        page.error?.message ||
            (status === 404
                ? "Página não encontrada"
                : "Ocorreu um erro inesperado"),
    );

    function goBack() {
        if (typeof window !== "undefined") {
            window.history.back();
        }
    }
</script>

<div
    class="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center sm:py-32 lg:px-8 bg-white dark:bg-neutral-950 transition-colors duration-500"
>
    <div
        class="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000"
    >
        <!-- Minimalist Icon -->
        <div
            class="mx-auto mb-12 flex h-24 w-24 items-center justify-center rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 shadow-sm"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="h-10 w-10 text-rose-600 dark:text-rose-500"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                />
            </svg>
        </div>

        <!-- Clean Typography -->
        <p
            class="text-sm font-bold tracking-[0.2em] text-rose-600 uppercase mb-4"
        >
            Erro {status}
        </p>
        <h1
            class="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-6xl dark:text-white"
        >
            {status === 404 ? "Página não encontrada" : "Algo correu mal"}
        </h1>
        <p
            class="mt-8 text-lg leading-8 text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto"
        >
            {message}. <br />
            Clique abaixo para voltar ao início ou regressar à página anterior.
        </p>

        <!-- Refined Buttons -->
        <div
            class="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
            <a
                href="/"
                class="w-full sm:w-auto rounded-xl bg-neutral-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
            >
                Ir para o Início
            </a>
            <button
                onclick={goBack}
                class="w-full sm:w-auto rounded-xl border border-neutral-200 bg-transparent px-8 py-4 text-sm font-semibold text-neutral-600 transition-all hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
            >
                Voltar Atrás
            </button>
        </div>
    </div>
</div>
