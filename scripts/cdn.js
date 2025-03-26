import fs from 'fs';
import path from 'path';
import COS from 'cos-nodejs-sdk-v5';

const CONFIGS = {
    Bucket: 'house-1300861583',
    Region: 'ap-chengdu',
    SecretId: 'YOUR_SECRET_ID',
    SecretKey: 'YOUR_SECRET_KEY',
    baseUrl: 'https://cdn.amillion.cn/',
    pathPrefix: 'saas/dist/',
    localCDNPath: './dist'
}

async function uploadBucket(filePath) {
    const cos = new COS({
        SecretId: CONFIGS.SecretId,
        SecretKey: CONFIGS.SecretKey,
    });
    try {
        const fileName = path.relative(path.resolve(CONFIGS.localCDNPath), filePath);
        const fileKey = `${CONFIGS.pathPrefix}${fileName}`;
        // 检查对象是否存在
        const exist = await cos.headObject({
            Bucket: CONFIGS.Bucket,
            Region: CONFIGS.Region,
            Key: fileKey,
        }).catch(() => { });

        if (exist && exist.statusCode === 200) {
            console.error('\x1b[33m', `✘ 忽略上传 已存在 ${filePath} `, `${CONFIGS.baseUrl}${fileKey}`, '\x1b[0m')
        } else {
            await cos.uploadFile({
                Bucket: 'house-1300861583',
                Region: 'ap-chengdu',
                Key: fileKey,
                FilePath: filePath,
            });
            console.log('\x1b[32m', `✔ 上传成功 [${filePath}]`, `${CONFIGS.baseUrl}${fileKey}`, '\x1b[0m')
        }
        return {
            err: null,
            data: {
                fileKey
            }
        }
    } catch (err) {
        console.error('\x1b[31m', '✘ 上传失败 ', filePath, '\x1b[0m')
        return { err: err, data: null };
    }
}

async function getFileList(dirPath) {
    let filesList = [];

    async function traverseDirectory(currentPath) {
        const items = fs.readdirSync(currentPath, { withFileTypes: true });

        for (const item of items) {
            const fullPath = path.join(currentPath, item.name);

            // 排除隐藏文件（以 . 开头的文件或目录）
            if (item.name.startsWith('.')) {
                continue;
            }

            if (item.isDirectory()) {
                await traverseDirectory(fullPath);
            } else if (item.isFile()) {
                filesList.push(fullPath);
            }
        }
    }

    await traverseDirectory(dirPath);

    return filesList;
}

async function run() {
    const files = await getFileList(path.resolve(CONFIGS.localCDNPath));

    if (files.length === 0) {
        console.log('没有需要上传的文件')
        // eslint-disable-next-line no-undef
        process.exit(1);
    }

    for (const file of files) {
        await uploadBucket(file);
    }
}

run()
