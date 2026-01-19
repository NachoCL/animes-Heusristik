<template>
  <div class="sm:px-5 max-w-screen">
    <div v-if="status === 'pending' && (!animes || animes.length === 0)" class="flex justify-center">
      <Spinner />
    </div>
    <div v-else-if="status === 'error' && (!animes || animes.length === 0)">
      <UError
        v-if="error"
        :error="error"
      />
    </div>
    <div v-else-if="animes && animes.length > 0">
      <ClientOnly>
        <Swiper
          :slides-per-view="1"
          :space-between="0"
          navigation
          :modules="[Navigation]"
          :breakpoints="breakpoints"
          :observer="true"
          :observe-parents="true"
          @reachEnd="LoadNextPage"
        >
          <SwiperSlide v-for="item in animes" :key="item.mal_id">
            <AnimeItem :item="item" />
          </SwiperSlide>
        </Swiper>
      </ClientOnly>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

const { animes, status, error, LoadNextPage } = await useAnimes();

const emit = defineEmits<{
  (e: 'load-more'): void;
}>();

const breakpoints = {
  500: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 30,
  },
  1024: {
    slidesPerView: 5,
    spaceBetween: 40,
  },
  1476: {
    slidesPerView: 6,
    spaceBetween: 40,
  },
  1800: {
    slidesPerView: 7,
    spaceBetween: 40,
  },
}

</script>
