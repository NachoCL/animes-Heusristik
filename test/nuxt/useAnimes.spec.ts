import { describe, it, expect, vi, afterEach } from 'vitest'
import { registerEndpoint, mockNuxtImport } from '@nuxt/test-utils/runtime'

import { useAnimes } from '../../app/composables/useAnimes'
import { getQuery } from 'h3'

describe('useAnimes', () => {
    afterEach(() => {
        vi.restoreAllMocks()

        clearNuxtData('animes')
        clearNuxtState('animes-list')
    })

    it('initializes with default values', async () => {
        registerEndpoint('https://api.jikan.moe/v4/anime', () => ({
            data: [],
            pagination: { current_page: 0, has_next_page: false }
        }))

        const { animes } = await useAnimes()

        expect(animes.value).toEqual([])
    })

    it('LoadNextPage appends data', async () => {
        const mockDataPage1 = [{ mal_id: 1, title: 'Anime 1' }]
        const mockDataPage2 = [{ mal_id: 2, title: 'Anime 2' }]

        registerEndpoint('https://api.jikan.moe/v4/anime', (evt) => {
            const query = getQuery(evt);
            if(query.page === '1') return { data: mockDataPage1 };
            if(query.page === '2') return { data: mockDataPage2 };
            return { data: [] }
        })

        const { animes, LoadNextPage } = await useAnimes()

        expect(animes.value).toHaveLength(1)
        expect(animes.value[0]?.title).toBe('Anime 1')

        await LoadNextPage()

        expect(animes.value).toHaveLength(2)
        expect(animes.value[1]?.title).toBe('Anime 2')
    })
})
