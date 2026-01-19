export const useAnimes = async () => {
  const page = useState<number>('page', () => 1)
  const animes = useState<Anime[]>('animes-list', () => [])

  const { data, status, refresh, error } = await useAsyncData(
    'animes',
    async () => $fetch<AnimesResponse>('https://api.jikan.moe/v4/anime', {
      method: 'GET',
      params: {
        limit: 24,
        page: page.value,
      },
    }), {
      default: () => ({ data: [], pagination: { current_page: 0, has_next_page: false } }),
    }
  )
  if (!animes.value.length) {
    animes.value = data.value?.data || []
  }

  const LoadNextPage = async () => {
    page.value++;
    await refresh();
    animes.value = [...(animes.value || []), ...(data.value?.data || [])]
  }

  return {
    animes: computed(() => animes.value),
    status,
    error,
    LoadNextPage,
  }
}