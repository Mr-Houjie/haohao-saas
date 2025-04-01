export function formatTimeAgo(time) {
    const date = time instanceof Date ? time : new Date(time);
    
    const now = new Date();
    
    const diff = now - date;
    
    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    const month = 30 * day;
    const year = 365 * day;
    
    if (diff < minute) {
      return '刚刚';
    } else if (diff < hour) {
      const minutes = Math.floor(diff / minute);
      return `${minutes}分钟前`;
    } else if (diff < day) {
      const hours = Math.floor(diff / hour);
      return `${hours}小时前`;
    } else if (diff < month) {
      const days = Math.floor(diff / day);
      return `${days}天前`;
    } else if (diff < year) {
      const months = Math.floor(diff / month);
      return `${months}个月前`;
    } else {
      const years = Math.floor(diff / year);
      return `${years}年前`;
    }
  }

export function debounce(fn, wait = 300) {
  let timer = null
  
  return function (...args) {
    if (timer) clearTimeout(timer)
    
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, wait)
  }
}

export function fileType(url) {
  // 图片格式
  const imgType = ['jpg', 'jpeg', 'png', 'gif', 'bmp']
  // 视频格式
  const videoType = ['mp4', 'avi', 'rmvb', 'mov', 'wmv', 'flv', 'mkv']
  // 音频格式
  const audioType = ['mp3', 'wav', 'wma', 'ogg', 'ape', 'flac', 'aac']
  // 文档格式
  const docType = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'pdf', 'txt', 'md']
  // 压缩格式
  const zipType = ['zip', 'rar', '7z', 'tar', 'gz']
  // 获取文件后缀名
  const type = url.split('.').pop()
  // 判断文件类型
  if (imgType.includes(type)) {
    return 'img'
  }
  if (videoType.includes(type)) {
    return 'video'
  }
  if (audioType.includes(type)) {
    return 'audio'
  }
  if (docType.includes(type)) {
    return 'doc'
  }
  if (zipType.includes(type)) {
    return 'zip'
  }
  return url.split('.').pop()
}
  