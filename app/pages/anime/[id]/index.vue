<template>
  <div v-if="animesStatus === 'pending' && (!animes || animes.length === 0)" class="flex justify-center">
    <Spinner />
  </div>
  <div v-else-if="animesStatus === 'error' && (!animes || animes.length === 0)">
    <UError
      v-if="animesError"
      :error="animesError"
    />
  </div>
  <section v-else-if="anime" class="flex flex-col gap-4 p-4 md:gap-10 md:p-10">
    <div class="flex flex-col items-start gap-4 md:flex-row md:gap-10">
      <img
        :src="anime.images.jpg.large_image_url"
        :alt="anime.title"
        class="object-cover w-auto h-auto rounded-lg max-h-96"
      />
      <div class="flex flex-col justify-between w-full min-w-0 wrap-break-words h-[-webkit-fill-available]">
        <UPageHeader
          :title="title"
          :description="anime.synopsis"
        />
        <div>
          <p><strong>Episodes:</strong> {{ anime.episodes }}</p>
          <p><strong>Duration:</strong> {{ anime.duration }}</p>
          <p><strong>Score:</strong> {{ anime.score }}</p>
        </div>
      </div>
    </div>

    <div v-if="episodesStatus === 'pending'" class="flex justify-center">
      <Spinner />
    </div>
    <div v-else-if="episodesStatus === 'error'">
      <UError
        v-if="episodesError"
        :error="episodesError"
      />
    </div>
    <UPageList v-else-if="episodesStatus === 'success' && episodes.length > 0">
      <UPageCard
        v-for="episode in episodes"
        :key="episode.mal_id"
        variant="ghost"
        :title="`${episode.mal_id}. ${episode.title}`"
        :description="`${new Date(episode.aired).toLocaleDateString()}`"
        class="my-1 border wrap-break-words border-white/10 hover:bg-white/10"
      >
      </UPageCard>
    </UPageList>
  </section>
</template>

<script setup lang="ts">
const { animes, status: animesStatus, error: animesError } = await useAnimes();

const route = useRoute();

const animeId = route.params.id;

const anime = computed(() => {
  return animes.value.find(a => a.mal_id === Number(animeId));
});

const title = computed(() => anime.value?.year ? `${anime.value?.title} (${anime.value?.year})` : anime.value?.title);

const { episodes, status: episodesStatus, error: episodesError } = await useAnimeEpisodes(animeId as string);

</script>