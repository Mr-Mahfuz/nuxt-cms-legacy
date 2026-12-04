<script setup lang="ts">
const { data: works } = await useAsyncData('works', () =>
  queryCollection('works')
    .order('year', 'DESC')
    .all()
)
</script>

<template>
  <main class="container mx-auto px-4 py-12 max-w-6xl">
    <h1 class="text-4xl font-extrabold text-gray-900 mb-10">Works</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <CardsWorkcard
        v-for="work in works"
        :key="work.path"
        :work="work"
      />
    </div>
  </main>
</template>