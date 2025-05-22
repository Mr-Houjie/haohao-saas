// eslint-disable-next-line no-undef
export const API_BASE_URL = process.env.NODE_ENV === 'development' 
  ? 'http://127.0.0.1:8000/api'
  : 'http://saas.amillion.cn/api'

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