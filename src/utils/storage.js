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
        return users.find(elem => elem.user.id === id)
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
        const index = users.findIndex(elem => elem.user.id === item.user.id)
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
        const index = users.findIndex(elem => elem.user.id === user.id)
        if (index === -1) {
            return
        }
        users[index].user = user
        localStorage.setItem(authedUsersStorage._key, JSON.stringify(users))
    },
    remove: (id) => {
        const values = localStorage.getItem(authedUsersStorage._key)
        const users = JSON.parse(values) || []
        const index = users.findIndex(elem => elem.user.id === id)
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