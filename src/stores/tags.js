import { ref } from 'vue'
import { defineStore } from 'pinia'
import { tagsApi } from '@/services'

export const useTagsStore = defineStore('tag', () => {
    const tags = ref(null)
    let fetchPromise = null

    const getTags = async () => {
        if (fetchPromise) {
            return fetchPromise
        }
        console.log('get tags')
        fetchPromise = tagsApi.list({
            is_active: 1
        }).then(res => {
            if (res?.code === 0) {
                const allTags = {}
                res.data.results.forEach(tag => {
                    if (!allTags[tag.type]) {
                        allTags[tag.type] = []
                    }
                    allTags[tag.type].push(tag)
                })
                tags.value = allTags
                return allTags
            }
        }).catch(() => {}).finally(() => {
            fetchPromise = null
        })

        return fetchPromise
    }

    return {
        tags,
        getTags
    }
})