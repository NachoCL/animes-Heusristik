export const useAnimeEpisodes = async (animeId: string) => {
  const { data, status, error } = await useAsyncData(
    `episodes-${animeId}`,
    async () => $fetch<EpisodesResponse>(`https://api.jikan.moe/v4/anime/${animeId}/episodes`, {
      method: 'GET',
    }), {
      default: () => ({ data: [], pagination: { current_page: 0, has_next_page: false } }),
    }
  )

  return {
    episodes: computed(() => data.value?.data),
    status,
    error,
  }
}