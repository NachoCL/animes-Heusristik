<template>
  <div class="flex flex-col gap-3 p-5 transition-all duration-300 rounded-lg group h-fit hover:bg-white/10">
    <NuxtLink :to="`/anime/${item.mal_id}`">
      <img
        :src="item.images.jpg.image_url"
        :alt="item.title"
        class="object-cover w-full h-auto rounded-lg xl:h-80"
      />
      <h2 class="overflow-hidden text-lg font-bold text-ellipsis whitespace-nowrap group-hover:whitespace-normal group-hover:overflow-visible">
        {{ item.title }}
      </h2>
      <div>
        <p>{{ item.episodes }} episodes</p>
        <p>{{ item.duration }}</p>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  item: Anime;
}>();
</script>
