// eslint-disable-next-line no-undef
export const API_BASE_URL = process.env.NODE_ENV === 'development' 
  ? '//saas.amillion.cn/__test/api'
  : '//saas.amillion.cn/api'

// eslint-disable-next-line no-undef
// export const API_BASE_URL = process.env.NODE_ENV === 'development' 
//   ? '//127.0.0.1:8001/api'
//   : '//saas.amillion.cn/api'

export const CDN_BASE_URL = 'https://cdn.amillion.cn/saas'

export const DEFAULT_AVATAR_URL = `${CDN_BASE_URL}/assets/avatar.png`

export const ROLE_NAMES = {
    'super': '超级管理员',
    'admin': '管理员',
    'user': '普通账号'
}

export const PERMISSIONS = {
  CLIENT_ASSIGN: 'client_assign',
  HOUSE_AUDIT: 'house_audit'
}