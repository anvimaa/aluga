<script lang="ts">
    const currentYear = new Date().getFullYear();
</script>

<footer
    class="bg-gray-100 dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 transition-colors duration-300"
>
    <div class="container mx-auto px-4 py-12 md:px-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div class="col-span-1 md:col-span-1">
                <a href="/" class="flex items-center gap-2 mb-4">
                    <div
                        class="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white shadow-md"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="2.5"
                            stroke="currentColor"
                            class="size-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                            />
                        </svg>
                    </div>
                    <span
                        class="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                        >alugua</span
                    >
                </a>
                <p
                    class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed"
                >
                    A plataforma de confiança para encontrar a tua próxima
                    estadia perfeita em Portugal.
                </p>
            </div>

            <div>
                <h4 class="font-bold text-gray-900 dark:text-white mb-4">
                    Empresa
                </h4>
                <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                        <a
                            href="/about"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Sobre nós</a
                        >
                    </li>
                    <li>
                        <a
                            href="/careers"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Carreiras</a
                        >
                    </li>
                    <li>
                        <a
                            href="/press"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Imprensa</a
                        >
                    </li>
                </ul>
            </div>

            <div>
                <h4 class="font-bold text-gray-900 dark:text-white mb-4">
                    Comunidade
                </h4>
                <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                        <a
                            href="/host"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Tornar-se anfitrião</a
                        >
                    </li>
                    <li>
                        <a
                            href="/blog"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Blog</a
                        >
                    </li>
                    <li>
                        <a
                            href="/guidelines"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Diretrizes</a
                        >
                    </li>
                </ul>
            </div>

            <div>
                <h4 class="font-bold text-gray-900 dark:text-white mb-4">
                    Suporte
                </h4>
                <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                        <a
                            href="/help"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Centro de Ajuda</a
                        >
                    </li>
                    <li>
                        <a
                            href="/safety"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Segurança</a
                        >
                    </li>
                    <li>
                        <a
                            href="/contact"
                            class="hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                            >Contactos</a
                        >
                    </li>
                </ul>
            </div>
        </div>

        <div
            class="border-t border-gray-200 dark:border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
            <p class="text-sm text-gray-500 dark:text-gray-500">
                &copy; {currentYear} Alugua Inc. Todos os direitos reservados.
            </p>
            <div class="flex gap-6 text-gray-400 dark:text-gray-500">
                <!-- Social placeholders -->
                <a
                    href="#"
                    class="hover:text-gray-900 dark:hover:text-white transition-colors"
                    >Instagram</a
                >
                <a
                    href="#"
                    class="hover:text-gray-900 dark:hover:text-white transition-colors"
                    >Twitter</a
                >
                <a
                    href="#"
                    class="hover:text-gray-900 dark:hover:text-white transition-colors"
                    >LinkedIn</a
                >
            </div>
        </div>
    </div>
</footer>
