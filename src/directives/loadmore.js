/**
 * Vue 3 LoadMore 指令
 * 用于滚动到底部触发加载更多功能
 * 
 * 使用方法: v-loadmore="loadMoreFunction"
 * 
 * 可选修饰符:
 * - window: 使用窗口作为滚动容器 (v-loadmore.window)
 * - horizontal: 水平滚动检测 (v-loadmore.horizontal)
 * 
 * 可选参数:
 * v-loadmore:disabled="isDisabled" - 是否禁用加载更多
 * v-loadmore:loading="isLoading" - 是否正在加载中
 * v-loadmore:distance="200" - 触发加载的距离阈值（像素）
 * v-loadmore:throttle="200" - 节流时间（毫秒）
 */

export const loadmore = {
    mounted(el, binding) {
      // 获取加载更多的回调函数
      const loadMore = binding.value;
      if (typeof loadMore !== 'function') {
        console.error('[v-loadmore] 值必须是一个函数');
        return;
      }
  
      // 配置选项
      const options = {
        disabled: false,      // 是否禁用
        loading: false,       // 是否加载中
        distance: 50,         // 触发距离（像素）
        throttle: 200,        // 节流时间（毫秒）
        useWindow: binding.modifiers.window, // 是否使用窗口作为滚动容器
        horizontal: binding.modifiers.horizontal // 是否为水平滚动
      };
  
      // 上次触发时间
      let lastTriggerTime = 0;
  
      // 检查是否应该加载更多
      const checkShouldLoadMore = () => {
        // 如果禁用或正在加载，则不触发
        if (options.disabled || options.loading) return;
  
        let shouldLoad = false;
        
        if (options.useWindow) {
          // 使用窗口作为滚动容器
          if (options.horizontal) {
            // 水平滚动
            const scrollLeft = window.scrollX || window.pageXOffset;
            const windowWidth = window.innerWidth;
            const documentWidth = document.documentElement.scrollWidth;
            
            shouldLoad = documentWidth - scrollLeft - windowWidth <= options.distance;
          } else {
            // 垂直滚动
            const scrollTop = window.scrollY || window.pageYOffset;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            
            shouldLoad = documentHeight - scrollTop - windowHeight <= options.distance;
          }
        } else {
          // 使用元素自身作为滚动容器
          if (options.horizontal) {
            // 水平滚动
            const scrollLeft = el.scrollLeft;
            const clientWidth = el.clientWidth;
            const scrollWidth = el.scrollWidth;
            
            shouldLoad = scrollWidth - scrollLeft - clientWidth <= options.distance;
          } else {
            // 垂直滚动
            const scrollTop = el.scrollTop;
            const clientHeight = el.clientHeight;
            const scrollHeight = el.scrollHeight;
            
            shouldLoad = scrollHeight - scrollTop - clientHeight <= options.distance;
          }
        }
  
        if (shouldLoad) {
          const now = Date.now();
          if (now - lastTriggerTime > options.throttle) {
            lastTriggerTime = now;
            loadMore();
          }
        }
      };
  
      // 滚动事件处理函数
      const handleScroll = () => {
        checkShouldLoadMore();
      };
  
      // 添加滚动事件监听
      if (options.useWindow) {
        window.addEventListener('scroll', handleScroll);
      } else {
        el.addEventListener('scroll', handleScroll);
      }
  
      // 保存相关数据到元素上
      el._loadmore = {
        options,
        handleScroll,
        
        // 更新选项的方法
        updateOptions(newOptions) {
          Object.assign(options, newOptions);
        },
        
        // 检查是否应该加载更多
        check() {
          setTimeout(() => checkShouldLoadMore(), 0);
        }
      };
  
      // 初始检查
      // el._loadmore.check();
    },
  
    updated(el, binding) {
      // 如果元素没有初始化，则返回
      if (!el._loadmore) return;
  
      // 获取加载更多的回调函数
      const loadMore = binding.value;
      if (typeof loadMore !== 'function') {
        console.error('[v-loadmore] 值必须是一个函数');
        return;
      }
  
      // 获取属性值
      const getBindingProp = (name) => {
        // 检查绑定参数
        if (binding.arg === name) {
          return binding.value;
        }
        
        // 检查元素属性
        const attrName = `loadmore-${name}`;
        const attrValue = el.getAttribute(attrName);
        if (attrValue !== null) {
          if (attrValue === 'true') return true;
          if (attrValue === 'false') return false;
          const numValue = Number(attrValue);
          return isNaN(numValue) ? attrValue : numValue;
        }
        
        // 检查组件实例上的属性
        if (binding.instance) {
          const propName = `loadmore${name.charAt(0).toUpperCase() + name.slice(1)}`;
          if (propName in binding.instance) {
            return binding.instance[propName];
          }
        }
        
        return undefined;
      };
  
      // 更新选项
      const newOptions = {
        disabled: getBindingProp('disabled'),
        loading: getBindingProp('loading'),
        distance: getBindingProp('distance'),
        throttle: getBindingProp('throttle')
      };
  
      // 过滤掉未定义的值
      const filteredOptions = Object.entries(newOptions)
        .filter(([, value]) => value !== undefined)
        .reduce((obj, [key, value]) => {
          obj[key] = value;
          return obj;
        }, {});
  
      // 更新选项
      el._loadmore.updateOptions(filteredOptions);
  
      // 如果从加载状态变为非加载状态，检查是否需要继续加载
      if (el._loadmore.options.loading === false && newOptions.loading === false) {
        el._loadmore.check();
      }
    },
  
    unmounted(el) {
      if (!el._loadmore) return;
      
      if (el._loadmore.options.useWindow) {
        window.removeEventListener('scroll', el._loadmore.handleScroll);
      } else {
        el.removeEventListener('scroll', el._loadmore.handleScroll);
      }
      
      delete el._loadmore;
    }
  };
  
  // 注册为插件
  export default {
    install(app) {
      app.directive('loadmore', loadmore);
    }
  };
  