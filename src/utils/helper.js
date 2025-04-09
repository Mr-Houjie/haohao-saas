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

/**
 * 精简的日期格式化函数
 * @param {Date|number|string} date - 日期对象、时间戳或日期字符串
 * @param {string} format - 格式化字符串
 * @returns {string} 格式化后的日期字符串
 * 
 * 支持的格式：
 * yyyy: 四位年份，如 2023
 * yy: 两位年份，如 23
 * MM: 两位月份，如 01-12
 * M: 一位月份，如 1-12
 * dd: 两位日期，如 01-31
 * d: 一位日期，如 1-31
 * HH: 两位小时(24小时制)，如 00-23
 * H: 一位小时(24小时制)，如 0-23
 * mm: 两位分钟，如 00-59
 * m: 一位分钟，如 0-59
 * ss: 两位秒钟，如 00-59
 * s: 一位秒钟，如 0-59
 */
export function formatDate(date, format = 'yyyy-MM-dd HH:mm:ss') {
  // 确保date是Date对象
  date = date instanceof Date ? date : new Date(date);
  
  // 检查日期是否有效
  if (isNaN(date.getTime())) {
    console.error('Invalid date');
    return '';
  }
  
  // 补零函数
  const pad = (num) => String(num).padStart(2, '0');
  
  // 格式化映射
  const formats = {
    yyyy: date.getFullYear(),
    yy: String(date.getFullYear()).slice(-2),
    MM: pad(date.getMonth() + 1),
    M: date.getMonth() + 1,
    dd: pad(date.getDate()),
    d: date.getDate(),
    HH: pad(date.getHours()),
    H: date.getHours(),
    mm: pad(date.getMinutes()),
    m: date.getMinutes(),
    ss: pad(date.getSeconds()),
    s: date.getSeconds()
  };
  
  return format.replace(/yyyy|yy|MM|M|dd|d|HH|H|mm|m|ss|s/g, match => formats[match]);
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
