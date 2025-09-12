import { PERMISSIONS } from '@/config'

function isBlank(value) {
    return value === null || value === undefined || value === '';
}

function _get(value = '', wrapCustom) {
    if (isBlank(value)) {
        return "";
    }
    let option = this.options.find(option => option.value === value);
    if (option) return option

    if (wrapCustom) {
        try {
            const unit = this.unit
            const arr = JSON.parse(value)
            if (arr.length === 2) {
                const [min, max] = arr
                if (min === "") {
                    return {
                        label: `小于${max}${unit}`,
                        value
                    }
                }
                if (max === "") {
                    return {
                        label: `大于${min}${unit}`,
                        value
                    }
                }
                return {
                    label: `${min}-${max}${unit}`,
                    value
                }
            }
        } catch(error) {
            console.log(error)
        }
    }
    return null
}
export const genderConst = {
    key: "genders",
    options: [
        {
            label: "先生",
            value: 0
        },
        {
            label: "女士",
            value: 1
        }
    ],
    get: (val) => _get.call(genderConst, val)
}

export const statusConst = {
    key: "status",
    options: [
        {
            label: "资料客",
            value: 0
        },
        {
            label: "正式客",
            value: 1
        },
        {
            label: "我司成交",
            value: 3
        },
        {
            label: "他司成交",
            value: 5
        },
        {
            label: "暂缓客",
            value: 4
        },
        {
            label: "无效客",
            value: 2
        },
    ],
    get: (val) => _get.call(statusConst, val)
}

export const houseStatusConst = {
    key: "housestatus",
    options: [
        {
            label: "在售",
            value: 1
        },
        {
            label: "我司售出",
            value: 0
        },
        {
            label: "他司售出",
            value: 4
        },
        {
            label: "暂缓",
            value: 2
        },
        {
            label: "无效",
            value: 3
        }
    ],
    get: (val) => _get.call(houseStatusConst, val)
}

export const demandConst = {
    key: "demands",
    options: [
        {
            label: "二手房",
            value: 0
        },
        {
            label: "新房",
            value: 1
        }
    ],
    get: (val) => _get.call(demandConst, val)
}

export const priceConst = {
    key: "prices",
    unit: "万",
    options: [
        {
            label: "50万以下",
            value: '[0,50]'
        },
        {
            label: "50-80万",
            value: '[50,80]'
        },
        {
            label: "80-100万",
            value: '[80,100]'
        },
        {
            label: "100-150万",
            value: '[100,150]'
        },
        {
            label: "150-200万",
            value: '[150,200]'
        },
        {
            label: "200-300万",
            value: '[200,300]'
        },
        {
            label: "300-500万",
            value: '[300,500]'
        },
        {
            label: "500-1000万",
            value: '[500,1000]'
        },
        {
            label: "1000万以上",
            value: '[1000,]'
        },
        {
            label: "2000万以上",
            value: '[2000,]'
        }
    ],
    get: (val) => _get.call(priceConst, val, true)
}

export const areaConst = {
    key: "areas",
    unit: "m²",
    options: [
        {
            label: "50m²以下",
            value: '[0,50]'
        },
        {
            label: "50-70m²",
            value: '[50,70]'
        },
        {
            label: "70-90m²",
            value: '[70,90]'
        },
        {
            label: "90-110m²",
            value: '[90,110]'
        },
        {
            label: "110-130m²",
            value: '[110,130]'
        },
        {
            label: "130-150m²",
            value: '[130,150]'
        },
        {
            label: "150-200m²",
            value: '[150,200]'
        },
        {
            label: "200m²以上",
            value: '[200,]'
        }
    ],
    get: (val) => {
        return _get.call(areaConst, val, true);
    }
}

export const roomConst = {
    key: "rooms",
    options: [
        {
            label: "套1",
            value: 1
        },
        {
            label: "套2",
            value: 2
        },
        {
            label: "套3",
            value: 3
        },
        {
            label: "套4",
            value: 4
        },
        {
            label: "套5",
            value: 5
        },
        {
            label: "套5+",
            value: 99
        },
    ],
    get: (val) => {
        return _get.call(roomConst, val);
    }
}

export const floorConst = {
    key: "floors",
    options: [
        {
            label: "不要一层",
            value: -1
        },
        {
            label: "低楼层",
            value: 1
        },
        {
            label: "中楼层",
            value: 2
        },
        {
            label: "高楼层",
            value: 3
        },
        {
            label: "不要顶层",
            value: -3
        },
    ],
    get: (val) => _get.call(floorConst, val)
}

export const floorFilterConst = {
    key: "floorfilter",
    options: [
        {
            label: "一层",
            value: 0
        },
        {
            label: "低楼层",
            value: 1
        },
        {
            label: "中楼层",
            value: 2
        },
        {
            label: "高楼层",
            value: 3
        },
        {
            label: "顶层",
            value: 4
        },
    ],
    get: (val) => _get.call(floorConst, val)
}


export const directionConst = {
    key: "directions",
    options: [
        {
            label: "东",
            value: 0
        },
        {
            label: "南",
            value: 1
        },
        {
            label: "西",
            value: 2
        },
        {
            label: "北",
            value: 3
        },
        {
            label: "东南",
            value: 4
        },
        {
            label: "西南",
            value: 5
        },
        {
            label: "东北",
            value: 6
        },
        {
            label: "西北",
            value: 7
        }
    ],
    get: (val) => _get.call(directionConst, val)
}

export const decorationConst = {
    key: "decorations",
    options: [
        {
            label: "毛坯",
            value: 0
        },
        {
            label: "简装",
            value: 1
        },
        {
            label: "精装",
            value: 2
        }
    ],
    get: (val) => _get.call(decorationConst, val)
}

export const ageConst = {
    key: "ages",
    options: [
        {
            label: "5年以内",
            value: 1
        },
        {
            label: "5-10年",
            value: 2
        },
        {
            label: "10-15年",
            value: 3
        },
        {
            label: "15-20年",
            value: 4
        },
        {
            label: "20年以上",
            value: 5
        },
    ],
    get: (val) => _get.call(ageConst, val)
}


export const channelConst = {
    options: [
        {
            label: "线上直播",
            value: "线上直播"
        },
        {
            label: "视频号",
            value: "视频号"
        },
        {
            label: "同事介绍",
            value: "同事介绍"
        },
        {
            label: "圈友",
            value: "圈友"
        },
        {
            label: "平台",
            value: "平台"
        },
        {
            label: "小区业主",
            value: "小区业主"
        },
        {
            label: "合伙人",
            value: "合伙人"
        }
    ],
    get: (val) => _get.call(channelConst, val)
}

export const clientTrackingConst = {
    options: [
        {
            label: "回拨",
            value: "回拨"
        },
        {
            label: "维护",
            value: "维护"
        },
        {
            label: "推房",
            value: "推房"
        },
        {
            label: "带看",
            value: "带看"
        },
        {
            label: "其他",
            value: "其他"
        }
    ]
}

export const trackingConst = {
    options: [
        {
            label: "业主跟进",
            value: "业主跟进"
        },
        {
            label: "议价",
            value: "议价"
        },
        {
            label: "面访",
            value: "面访"
        },
        {
            label: "回访",
            value: "回访"
        },
        {
            label: "谈委托",
            value: "谈委托"
        },
        {
            label: "带看",
            value: "带看"
        },
        {
            label: "勘察看房",
            value: "勘察看房"
        },
        {
            label: "派单驻守",
            value: "派单驻守"
        }
    ]
}

export const hasTrackingConst = {
    options: [
        {
            label: "有跟进",
            value: 1
        },
        {
            label: "无跟进",
            value: 0
        },
        {
            label: "24h未跟进",
            value: '!24h'
        }
    ]
}

export const poolConst = {
    options: [
        {
            label: "公客",
            value: 0
        },
        {
            label: "私客",
            value: 1
        },
        {
            label: "即将转公",
            value: 2
        },
        {
            label: "待分配",
            value: 3
        }
    ]
}

export const getBriefLabels = function (values = {}) {
    const keys = Object.keys(values);
    const labels = [];
    keys.forEach(key => {
        const itemValues = Array.isArray(values[key]) ? values[key] : [values[key]];
        const constant = [
            genderConst, statusConst, demandConst, priceConst, areaConst, roomConst, floorConst, 
            directionConst, decorationConst, ageConst
        ].find(item => item.key === key)

        if (constant) {
            itemValues.forEach(value => {
                const label = constant.get(value)?.label;
                if (label) {
                    labels.push(label);
                }
            })
        }
    })
    return labels.join(' Ι ').slice(0, 20);
}

export const numberConst = {
    options: [
        {
            label: "1",
            value: 1
        },
        {
            label: "2",
            value: 2
        },
        {
            label: "3",
            value: 3
        },
        {
            label: "4",
            value: 4
        },
        {
            label: "5",
            value: 5
        },
        {
            label: "6",
            value: 6
        },
        {
            label: "7",
            value: 7
        },
        {
            label: "8",
            value: 8
        },
        {
            label: "9",
            value: 9
        },
        {
            label: "10",
            value: 10
        }
    ]
}


export const propertyYearConst = {
    key: "propertyYears",
    options: [
        {
            label: "不满两年",
            value: 0
        },
        {
            label: "满两年",
            value: 1
        },
        {
            label: "满五年",
            value: 2
        }
    ],
    get: (val) => _get.call(propertyYearConst, val)
}

export const occupancyConst = {
    key: "occupancies",
    options: [
        {
            label: "闲置",
            value: 0
        },
        {
            label: "自住",
            value: 1
        },
        {
            label: "出租",
            value: 2
        }
    ],
    get: (val) => _get.call(occupancyConst, val)
}

export const viewingTimeConst = {
    key: "viewingTimes",
    options: [
        {
            label: "随时可看",
            value: 0
        },
        {
            label: "提前预约", 
            value: 1
        },
        {
            label: "不方便看",
            value: 2
        }
    ],
    get: (val) => _get.call(viewingTimeConst, val)
}

export const boolConst = {
    key: "bools",
    options: [
        {
            label: "是",
            value: 1
        },
        {
            label: "否", 
            value: 0
        }
    ],
    transValue: (val) => {
        if (val === null) {
            return null;
        }
        return val ? 1 : 0;
    },
    get: (val) => _get.call(boolConst, boolConst.transValue(val))
}

export const clientLevelConst = {
    key: "clientLevels",
    options: [
        {
            label: "A(急迫)",
            value: 'A',
            text: '急迫'
        },
        {
            label: "B(较强)",
            value: 'B',
            text: '较强'
        },
        {
            label: "C(一般)",
            value: 'C',
            text: '一般'
        },
        {
            label: "D(较弱)",
            value: 'D',
            text: '较弱'
        },
        {
            label: "E(暂不关注)",
            value: 'E',
            text: '暂不关注'
        }
    ],
    get: (val) => _get.call(clientLevelConst, val)
}


export const houseLevelConst = {
    key: "houseLevels",
    options: [
        {
            label: "A(优质)",
            value: 'A'
        },
        {
            label: "B(较好)",
            value: 'B'
        },
        {
            label: "C(一般)",
            value: 'C'
        },
        {
            label: "D(较差)",
            value: 'D'
        }
    ],
    get: (val) => _get.call(houseLevelConst, val)
}

export const photoConst = {
    key: "photos",
    options: [
        {
            label: "全部",
            value: ''
        },
        {
            label: "视频",
            value: 'videos'
        },
        {
            label: "VR",
            value: 'vrs'
        },
        {
            label: "户型图",
            value: 'layout_imgs'
        },
        {
            label: "客厅",
            value: 'livingroom_imgs',
            sortable: true
        },
        {
            label: "卧室",
            value: 'bedroom_imgs',
            sortable: true
        },
        {
            label: "餐厅",
            value: 'diningroom_imgs',
            sortable: true
        },
        {
            label: "厨房",
            value: 'kitchen_imgs',
            sortable: true
        },
        {
            label: "卫生间",
            value: 'bathroom_imgs',
            sortable: true
        },
        {
            label: "阳台",
            value: 'balcony_imgs',
            sortable: true
        },
        {
            label: "外景",
            value: 'exterior_imgs',
            sortable: true
        },
        {
            label: "其它图",
            value: 'other_imgs',
            sortable: true
        }
    ],
    get: (val) => _get.call(photoConst, val)
}

export const fileConst = {
    key: "files",
    options: [
        {
            label: "全部",
            value: ''
        },
        {
            label: "身份证",
            value: 'idcard_files'
        },
        {
            label: "房产证",
            value: 'certificate_files'
        },
        {
            label: "委托书",
            value: 'contract_files'
        },
        {
            label: "其它附件",
            value: 'other_files'
        }
    ],
    get: (val) => _get.call(fileConst, val)
}

export const houseTagConst = {
    key: "tags",
    options: [
        {
            label: "必看好房",
            value: '必看好房'
        },
        {
            label: "近地铁",
            value: '近地铁'
        },
        {
            label: "房东急售",
            value: '房东急售'
        },
        {
            label: "优质户型",
            value: '优质户型'
        },
        {
            label: "南边通透",
            value: '南边通透'
        }
    ],
    get: (val) => _get.call(fileConst, val)
}

export const clientTagConst = {
    key: "tags",
    options: [
        {
            label: "VIP客户",
            value: 'VIP'
        },
        {
            label: "SVIP客户",
            value: 'SVIP'
        }
    ],
    get: (val) => _get.call(fileConst, val)
}

export const publishStatusConst = {
    key: "publish_status",
    options: [
        {
            label: "转公房源",
            value: 99
        },
        {
            label: "未上架",
            value: 0
        },
        {
            label: "待审核",
            value: 1
        },
        {
            label: "已上架",
            value: 2
        }
    ],
    get: (val) => _get.call(publishStatusConst, val)
}

// 权限
export const permissionConst = {
    key: "permissions",
    options: [
        {
            label: "客源分配",
            value: PERMISSIONS.CLIENT_ASSIGN
        },
        {
            label: "房源审核",
            value: PERMISSIONS.HOUSE_AUDIT
        }
    ],
    get: (val) => _get.call(permissionConst, val)
}

// 钥匙类型
export const keyTypeConst = {
    key: "keytypes",
    options: [
        {
            label: "机械锁",
            value: 1
        },
        {
            label: "密码锁",
            value: 2
        }
    ],
    get: (val) => _get.call(keyTypeConst, val)
}

// 房源排序
export const houseSortConst = {
    key: "housesorts",
    options: [
        {
            label: "总价由高到低",
            value: 'price,desc'
        },
        {
            label: "总价由低到高",
            value: 'price,asc'
        },
        {
            label: "面积从大到小",
            value: 'area,desc'
        },
        {
            label: "面积从小到大",
            value: 'area,asc'
        },
        {
            label: "单价由高到低",
            value: 'unit_price,desc'
        },
        {
            label: "单价由低到高",
            value: 'unit_price,asc'
        },
        {
            label: "跟进从新到旧",
            value: 'tracking,desc'
        },
        {
            label: "跟进从旧到新",
            value: 'tracking,asc'
        },
        {
            label: "录入从新到旧",
            value: 'created_at,desc'
        },
        {
            label: "录入从旧到新",
            value: 'created_at,asc'
        },
        {
            label: "涨价从多到少",
            value: 'price_up,desc'
        },
        {
            label: "降价从多到少", 
            value: 'price_down,desc'
        },
        {
            label: "转公从急到缓",
            value: 'public_at,asc'
        }
    ],
    get: (val) => _get.call(houseSortConst, val)
}

export const clientSortConst = {
    key: "clientsorts",
    options: [
        {
            label: "跟进从新到旧",
            value: 'tracking,desc'
        },
        {
            label: "跟进从旧到新",
            value: 'tracking,asc'
        },
        {
            label: "录入从新到旧",
            value: 'created_at,desc'
        },
        {
            label: "录入从旧到新",
            value: 'created_at,asc'
        },
        {
            label: "转公从急到缓",
            value: 'public_at,asc'
        }
    ],
    get: (val) => _get.call(clientSortConst, val)
}

export const priceChangeConst = {
    key: "priceChanges",
    options: [
        {
            label: "涨价",
            value: 'up'
        },
        {
            label: "降价",
            value: 'down'
        }
    ],
    get: (val) => _get.call(priceChangeConst, val)
}

export const houseAuditConst = {
    key: "houseAudits",
    options: [
        {
            label: "上架审核",
            value: 'pending'
        },
        {
            label: "实堪审核",
            value: 'inspection'
        },
        {
            label: "钥匙审核",
            value: 'key'
        }
    ],
    get: (val) => _get.call(houseAuditConst, val)
}


export const key4all = '_all_'