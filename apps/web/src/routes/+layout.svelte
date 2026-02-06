<script lang="ts">
	import "../app.css";
	import Header from "../components/Header.svelte";
	import { ModeWatcher } from "mode-watcher";

	const { children } = $props();
</script>

<ModeWatcher />

<div class="grid h-svh grid-rows-[auto_1fr]">
	<Header />
	<main class="overflow-y-auto">
		{@render children()}
	</main>
</div>
