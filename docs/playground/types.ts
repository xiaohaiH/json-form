export type DependencyKey = 'vue' | 'ui' | 'form';
export type VersionMode = 'current' | 'latest' | 'custom';

export interface PlaygroundDependency {
    name: string;
    label: string;
    version: string;
}

/** 启动或构建文档时读取的当前包与已安装依赖版本 */
export interface PlaygroundDependencies {
    vue: PlaygroundDependency;
    ui: PlaygroundDependency;
    form: PlaygroundDependency;
}

export interface VersionChoice {
    mode: VersionMode;
    version: string;
}

/** 同时保存选择方式与解析结果, 最新版在刷新后仍使用上次保存的精确版本 */
export interface DependencyPreferences {
    choices: Record<DependencyKey, VersionChoice>;
    versions: Record<DependencyKey, string>;
}

export interface RuntimeDependencies {
    vue: string;
    ui: string;
    form: string;
    /** 仅自带表单库且存在开发产物时使用本地代码, 显式选版本后使用 CDN */
    useLocalForm: boolean;
}
