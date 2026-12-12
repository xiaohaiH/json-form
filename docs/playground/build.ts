import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import type { ConfigEnv } from 'vite';
import type { PlaygroundDependencies } from './types';

interface PlaygroundPluginOptions {
    /** 适配包根目录, 用于解析该包自身及对应 Vue 主版本的依赖 */
    root: string;
    ui: { name: string; label: string };
}

/**
 * 在 Vite 配置阶段读取当前包及其依赖版本, 避免 CDN 地址与项目版本脱节
 * 返回最小插件结构, 兼容文档宿主与工作区使用不同的 Vite 主版本
 */
export function createPlaygroundDependenciesPlugin(options: PlaygroundPluginOptions) {
    const require = createRequire(join(options.root, 'package.json'));
    const bundlePath = join(options.root, 'dist/index.umd.js');

    return {
        name: 'json-form-playground-dependencies',
        config(_: unknown, { command }: Pick<ConfigEnv, 'command'>) {
            const form = JSON.parse(readFileSync(join(options.root, 'package.json'), 'utf8')) as { name: string; version: string };
            const vue = require('vue/package.json') as { version: string };
            const ui = require(`${options.ui.name}/package.json`) as { version: string };
            const dependencies: PlaygroundDependencies = {
                vue: { name: 'vue', label: 'Vue', version: vue.version },
                ui: { ...options.ui, version: ui.version },
                form: { name: form.name, label: 'JSON Form', version: form.version },
            };

            // 生产构建只保留版本元信息, 不读取或内嵌本地 UMD 代码
            return {
                define: {
                    __LOCAL_BUNDLED_SOURCE__: JSON.stringify(command === 'serve' && existsSync(bundlePath) ? readFileSync(bundlePath, 'utf8') : ''),
                    __PLAYGROUND_DEPENDENCIES__: JSON.stringify(dependencies),
                },
            };
        },
    };
}
