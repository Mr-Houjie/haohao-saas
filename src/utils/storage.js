export const organizationStorage = {
    _key: 'organization',
    get: () => {
        const values = localStorage.getItem(organizationStorage._key)
        if (!values) {
            return null
        }
        return JSON.parse(values)
    },
    set: (values) => {
        return localStorage.setItem(organizationStorage._key, JSON.stringify(values))
    },
    clear: () => {
        return localStorage.removeItem(organizationStorage._key)
    }
}