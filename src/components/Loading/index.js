import { createApp, h } from 'vue'
import LoadingComponent from './index.vue'
import { delay } from '@/utils/helper'

const instances = new Map()

class Loading {
    /**
     * 显示加载中
     * @param {Object} options - 配置选项
     * @returns {Object} 加载实例，包含 close 方法
     */
    static show(options = {}) {
        // 生成唯一ID
        const id = `loading-${Date.now()}`

        // 创建挂载点
        const container = document.createElement('div')
        document.body.appendChild(container)

        // 默认配置
        const defaultOptions = {
            visible: true,
            type: 'dot'
        }

        let extraOptions = {}
        if (options.mask === false) {
            extraOptions = {
                color: 'var(--color-primary)',
                textColor: 'var(--color-primary)'
            }
        }
        // 合并配置
        const mergedOptions = { ...defaultOptions, ...extraOptions, ...options }

        // 创建Vue应用
        const app = createApp({
            render() {
                return h(LoadingComponent, mergedOptions)
            }
        })

        // 挂载应用
        const vm = app.mount(container)

        // 创建实例对象
        const instance = {
            id,
            vm,
            container,
            options: mergedOptions,
            close: () => Loading.close(id)
        }

        // 存储实例
        instances.set(id, instance)

        // 处理超时自动关闭
        if (options.timeout && options.timeout > 0) {
            setTimeout(() => {
                Loading.close(id)
            }, options.timeout)
        }

        return instance
    }

    /**
     * 关闭指定的加载实例
     * @param {string|Object} idOrInstance - 实例ID或实例对象
     */
    static async close(idOrInstance) {
        await delay(300)

        let id = idOrInstance
    
        if (typeof idOrInstance === 'object' && idOrInstance !== null) {
            id = idOrInstance.id
        }
    
        const instance = instances.get(id)
        if (!instance) return
    
        try {
            if (instance.vm && instance.vm._instance && instance.vm._instance.app) {
                instance.vm._instance.app.unmount();
            } else if (instance.app) {
                instance.app.unmount();
            }
            if (instance.container && document.body.contains(instance.container)) {
                document.body.removeChild(instance.container);
            }
            instances.delete(id);
        } catch {
            if (instance.container && instance.container.parentNode) {
                instance.container.parentNode.removeChild(instance.container);
            }
            instances.delete(id);
        } finally {
            if (instances.has(id)) {
                instances.delete(id);
            }
        }        
    }

    /**
     * 关闭所有加载实例
     */
    static closeAll() {
        instances.forEach((instance) => {
            Loading.close(instance.id)
        })
    }

    /**
     * 更新指定加载实例的配置
     * @param {string|Object} idOrInstance - 实例ID或实例对象
     * @param {Object} options - 新的配置选项
     */
    static update(idOrInstance, options = {}) {
        let id = idOrInstance

        // 如果传入的是实例对象，则获取其ID
        if (typeof idOrInstance === 'object' && idOrInstance !== null) {
            id = idOrInstance.id
        }

        const instance = instances.get(id)
        if (!instance) return

        // 更新配置
        Object.assign(instance.options, options)
    }

    /**
     * 获取所有活跃的加载实例
     * @returns {Array} 实例数组
     */
    static getInstances() {
        return Array.from(instances.values())
    }
}

export default Loading
