<script lang="ts">
	import ThemeToggle from "./ThemeToggle.svelte";

	const links = [
		{ to: "/", label: "Início" },
		{ to: "/properties", label: "Imóveis" },
		{ to: "/about", label: "Sobre" },
		{ to: "/contact", label: "Contacto" },
	];
</script>

<div
	class="sticky top-0 z-50 bg-white/80 dark:bg-neutral-950/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-white/10 transition-colors duration-300"
>
	<div
		class="container mx-auto flex flex-row items-center justify-between px-4 py-4 md:px-6"
	>
		<!-- Brand / Logo -->
		<a
			href="/"
			class="flex items-center gap-2 transition-opacity hover:opacity-80"
		>
			<!-- Simple SVG Logo Example -->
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
				class="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white transition-colors duration-300"
				>alugua</span
			>
		</a>

		<!-- Navigation (Desktop) -->
		<nav class="hidden gap-6 md:flex">
			{#each links as link (link.to)}
				<a
					href={link.to}
					class="rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white transition-colors"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<!-- Right Side -->
		<div class="flex items-center gap-2">
			<button
				class="hidden rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white md:block transition-colors"
			>
				Coloca o teu espaço no alugua
			</button>
			<div
				class="hidden md:block h-6 w-px bg-gray-200 dark:bg-white/20 mx-1 transition-colors"
			></div>
			<ThemeToggle />
		</div>
	</div>
</div>
