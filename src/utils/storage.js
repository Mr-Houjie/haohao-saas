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

export const authStorage = {
    save: (token, refresh, userId) => {
        localStorage.setItem('userId', userId)
        localStorage.setItem('token', token)
        localStorage.setItem('refreshToken', refresh)
    },
    getUserId: () => {
        return localStorage.getItem('userId')
    },
    clear: () => {
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('userId')
    },
}

export const authedUsersStorage = {
    _key: 'authed_users',
    get: (id) => {
        const values = localStorage.getItem(authedUsersStorage._key)
        if (!values) {
            return null
        }
        const users = JSON.parse(values)
        return users.find(elem => elem.user?.id === id)
    },
    getAll: () => {
        const values = localStorage.getItem(authedUsersStorage._key)
        if (!values) {
            return []
        }
        return JSON.parse(values)
    },
    set: (item) => {
        const values = localStorage.getItem(authedUsersStorage._key)
        const users = JSON.parse(values) || []
        const index = users.findIndex(elem => elem.user?.id === item.user.id)
        if (index === -1) {
            users.push(item)
        } else {
            users[index] = item
        }
        localStorage.setItem(authedUsersStorage._key, JSON.stringify(users))
    },
    setUserInfo: (user) => {
        const values = localStorage.getItem(authedUsersStorage._key)
        const users = JSON.parse(values) || []
        const index = users.findIndex(elem => elem.user?.id === user.id)
        if (index === -1) {
            return
        }
        users[index].user = user
        localStorage.setItem(authedUsersStorage._key, JSON.stringify(users))
    },
    remove: (id) => {
        const values = localStorage.getItem(authedUsersStorage._key)
        const users = JSON.parse(values) || []
        const index = users.findIndex(elem => elem.user?.id === id)
        if (index === -1) {
            return
        }
        users.splice(index, 1)
        localStorage.setItem(authedUsersStorage._key, JSON.stringify(users))
    },
    clear: () => {
        return localStorage.removeItem(authedUsersStorage._key)
    }
}

export const commonUsersStorage = {
    _key: 'common_selected_users',
    getAll: () => {
        const values = localStorage.getItem(commonUsersStorage._key)
        if (!values) {
            return []
        }
        let users = []
        try {
            users = JSON.parse(values) || []
        } catch(e) {
            console.error(e)
        }
        return users
    },
    set: (item) => {
        const maxLength = 10
        const values = localStorage.getItem(commonUsersStorage._key)
        let users = []
        try {
            users = JSON.parse(values) || []
        } catch (e) {
            console.error(e)
        }
        const index = users.findIndex(elem => elem.value === item.value)
        if (index !== -1) {
            users.splice(index, 1)
        }
        users.unshift(item)
        if (users.length > maxLength) {
            users = users.slice(0, maxLength)
        }
        localStorage.setItem(commonUsersStorage._key, JSON.stringify(users))
        return users
    },
    clear: () => {
        return localStorage.removeItem(commonUsersStorage._key)
    }
}