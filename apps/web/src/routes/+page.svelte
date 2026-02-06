<script lang="ts">
   import Hero from "@/components/Hero.svelte";
   import PropertyCard from "@/components/PropertyCard.svelte";
   import Categories from "@/components/Categories.svelte";
   import type { Property } from "@/data";

   // Use shared data
   let featuredProperties: Property[] = $state([]);

   async function getProperties() {
      const response = await fetch("http://localhost:3000/api/properties");
      const data = await response.json();
      featuredProperties = data.data as Property[];
   }

   $effect(() => {
      getProperties();
   });
</script>

<Hero />

<div class="container mx-auto px-4 py-16 md:px-6">
   <div
      class="mb-10 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between"
   >
      <div>
         <h2
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 md:text-4xl transition-colors"
         >
            Coleção Exclusiva
         </h2>
         <p
            class="mt-2 text-lg text-gray-500 dark:text-gray-400 transition-colors"
         >
            Descobre a nossa seleção de casas únicas e avaliadas com 5 estrelas.
         </p>
      </div>

      <div class="w-full md:w-auto overflow-x-auto">
         <Categories />
      </div>
   </div>

   <div
      class="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-16"
   >
      {#each featuredProperties as property (property.id)}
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

   <div class="flex justify-center">
      <a
         href="/properties"
         class="rounded-xl border-2 border-gray-900 dark:border-gray-100 bg-transparent px-8 py-3 font-semibold text-gray-900 dark:text-gray-100 transition-colors hover:bg-gray-50 dark:hover:bg-gray-100 dark:hover:text-gray-900"
      >
         Ver todas as casas
      </a>
   </div>
</div>

<!-- Benefits Section -->
<div
   class="bg-gray-50 dark:bg-neutral-900/50 py-24 transition-colors duration-300"
>
   <div class="container mx-auto px-4 md:px-6">
      <div class="mb-16 text-center">
         <h2
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl transition-colors mb-4"
         >
            Porquê reservar com o alugua?
         </h2>
         <p class="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Garantimos a melhor experiência de estadia com segurança e suporte
            dedicado.
         </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
         <!-- Benefit 1 -->
         <div class="flex flex-col items-center text-center">
            <div
               class="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-6 font-bold"
            >
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-8"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                  />
               </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">
               Reservas Seguras
            </h3>
            <p class="text-gray-500 dark:text-gray-400 leading-relaxed">
               Todos os pagamentos são protegidos e processados de forma segura.
               A tua tranquilidade é a nossa prioridade.
            </p>
         </div>

         <!-- Benefit 2 -->
         <div class="flex flex-col items-center text-center">
            <div
               class="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-6 font-bold"
            >
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-8"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
               </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">
               Curadoria de Qualidade
            </h3>
            <p class="text-gray-500 dark:text-gray-400 leading-relaxed">
               Selecionamos apenas as melhores casas e os anfitriões mais bem
               avaliados para garantir uma estadia inesquecível.
            </p>
         </div>

         <!-- Benefit 3 -->
         <div class="flex flex-col items-center text-center">
            <div
               class="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-6 font-bold"
            >
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-8"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
               </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">
               Suporte 24/7
            </h3>
            <p class="text-gray-500 dark:text-gray-400 leading-relaxed">
               A nossa equipa de apoio está disponível a qualquer hora, todos os
               dias, para ajudar com o que precisares.
            </p>
         </div>
      </div>
   </div>
</div>

<!-- CTA Section -->
<div class="bg-white dark:bg-neutral-950 py-24 transition-colors duration-300">
   <div class="container mx-auto px-4 md:px-6">
      <div
         class="relative overflow-hidden rounded-3xl bg-rose-600 px-6 py-20 text-center text-white md:px-12 lg:px-24 shadow-2xl"
      >
         <!-- Decorative circles -->
         <div
            class="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-500 rounded-full opacity-50 blur-3xl"
         ></div>
         <div
            class="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-rose-700 rounded-full opacity-50 blur-3xl"
         ></div>

         <div class="relative z-10">
            <h2 class="mb-6 text-3xl font-bold md:text-5xl tracking-tight">
               Tens um espaço extra?
            </h2>
            <p
               class="mb-10 text-lg font-medium text-rose-100 md:text-xl max-w-2xl mx-auto"
            >
               Junta-te à nossa comunidade de anfitriões e começa a ganhar
               dinheiro partilhando a tua casa com viajantes de todo o mundo.
            </p>
            <div
               class="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
               <button
                  class="w-full sm:w-auto rounded-xl bg-white px-8 py-4 font-bold text-rose-600 transition-colors hover:bg-gray-100 shadow-xl"
               >
                  Começar a hospedar
               </button>
               <button
                  class="w-full sm:w-auto rounded-xl border-2 border-white bg-transparent px-8 py-4 font-bold text-white transition-colors hover:bg-white/10"
               >
                  Saber mais
               </button>
            </div>
         </div>
      </div>
   </div>
</div>
