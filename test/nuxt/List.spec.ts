import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import List from '../../app/components/List.vue'
import { useAnimes } from '../../app/composables/useAnimes'

vi.mock('../../app/composables/useAnimes', () => ({
  useAnimes: vi.fn()
}))

describe('List.vue', () => {
  it('renders spinner when pending', async () => {
    vi.mocked(useAnimes).mockResolvedValue({
      status: ref('pending'),
      animes: ref([]),
      error: ref(null),
      LoadNextPage: vi.fn(),
      currentSlide: ref(0)
    })

    const component = await mountSuspended(List)
    expect(component.findComponent({ name: 'Spinner' }).exists()).toBe(true) // Assuming Spinner is a component or we find by class
  })

  it('renders swiper when data is present', async () => {
    // @ts-ignore
    vi.mocked(useAnimes).mockResolvedValue({
      status: ref('success'),
      animes: ref([{ mal_id: 1, title: 'Test Anime', images: { jpg: { url: 'test.jpg' } }, episodes: 12, duration: '24 min per ep' }]),
      error: ref(null),
      LoadNextPage: vi.fn(),
      currentSlide: ref(0)
    })


    const component = await mountSuspended(List)
    expect(component.find('.swiper').exists()).toBe(true)
  })
})
