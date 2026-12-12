import { computed, ref, shallowRef } from 'vue';
import type { DependencyKey, DependencyPreferences, PlaygroundDependencies, RuntimeDependencies, VersionChoice } from './types';

export const dependencyKeys: DependencyKey[] = ['vue', 'ui', 'form'];
// 同一文档站的所有预览共享设置, 不同适配包使用独立的存储键
const stores = new Map<string, ReturnType<typeof createDependencySettings>>();
// 只检查服务返回和存储中的确切版本, 不限制用户输入的版本标识
const resolvedVersionPattern = /^\d+\.\d+\.\d+(?:-[\da-z.-]+)?(?:\+[\da-z.-]+)?$/i;

interface VersionMetadata {
    version?: string;
    versions?: string[];
}
const stablePattern = /^\d+\.\d+\.\d+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function createDependencySettings(defaults: PlaygroundDependencies, hasLocalForm: boolean) {
    const storageKey = `json-form:playground:versions:${defaults.form.name}`;
    const createDefaults = (): DependencyPreferences => ({
        choices: { vue: { mode: 'current', version: '' }, ui: { mode: 'current', version: '' }, form: { mode: 'current', version: '' } },
        versions: { vue: defaults.vue.version, ui: defaults.ui.version, form: defaults.form.version },
    });
    const active = shallowRef(createDefaults());
    const revision = ref(0);
    const saving = ref(false);
    const runtime = computed<RuntimeDependencies>(() => ({
        ...active.value.versions,
        useLocalForm: hasLocalForm && active.value.choices.form.mode === 'current',
    }));
    let subscribers = 0;

    /** 只恢复合法的版本快照, 自带版本始终跟随当前构建的依赖信息 */
    function parseStored(raw: string | null): DependencyPreferences | undefined {
        if (!raw) return createDefaults();
        try {
            const data: unknown = JSON.parse(raw);
            if (!isRecord(data) || data.format !== 1 || !isRecord(data.choices) || !isRecord(data.versions)) return;
            const result = createDefaults();
            for (const key of dependencyKeys) {
                const choice = data.choices[key];
                const version = data.versions[key];
                if (!isRecord(choice) || (choice.mode !== 'current' && choice.mode !== 'latest' && choice.mode !== 'custom') || typeof choice.version !== 'string' || typeof version !== 'string') return;
                if (choice.mode !== 'current' && !resolvedVersionPattern.test(version)) return;
                if (choice.mode === 'latest' && (!stablePattern.test(version) || version.split('.')[0] !== defaults[key].version.split('.')[0])) return;
                if (choice.mode === 'custom' && !choice.version.trim()) return;
                result.choices[key] = { mode: choice.mode, version: choice.version };
                if (choice.mode !== 'current') result.versions[key] = version;
            }
            return result;
        }
        catch { return; }
    }

    function apply(preferences: DependencyPreferences) {
        // 选项可以变化, 只有确切版本或本地/CDN 来源变化时才重建预览
        const runtimeChanged = dependencyKeys.some((key) => runtime.value[key] !== preferences.versions[key])
            || runtime.value.useLocalForm !== (hasLocalForm && preferences.choices.form.mode === 'current');
        active.value = preferences;
        if (runtimeChanged) revision.value += 1;
    }

    function receiveStorage(event: StorageEvent) {
        if (event.key !== storageKey) return;
        const preferences = parseStored(event.newValue);
        if (preferences) apply(preferences);
    }

    // 离开示例页时会停止监听, 返回时重新读取存储以补齐其他标签页的更新
    function mount() {
        if (subscribers === 0) {
            try {
                apply(parseStored(localStorage.getItem(storageKey)) ?? createDefaults());
            }
            catch { /* 存储不可用时保留当前会话设置 */ }
            window.addEventListener('storage', receiveStorage);
        }
        subscribers += 1;
    }

    // 最后一个预览卸载后才移除监听, 不影响同页其他示例
    function unmount() {
        if (--subscribers === 0) window.removeEventListener('storage', receiveStorage);
    }

    /** 每个查询源独立超时, npm 不可用时继续尝试 CDN 元信息 */
    async function requestMetadata(url: string): Promise<Record<string, unknown>> {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);
        try {
            const response = await fetch(url, {
                signal: controller.signal,
                headers: { Accept: url.startsWith('https://registry.npmjs.org/') ? 'application/vnd.npm.install-v1+json' : 'application/json' },
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data: unknown = await response.json();
            if (!isRecord(data)) throw new Error('返回了无效的版本信息');
            return data;
        }
        catch (cause) {
            if (controller.signal.aborted) throw new Error('版本查询超时');
            throw cause;
        }
        finally { clearTimeout(timeout); }
    }

    /** 版本列表由 npm 或 jsDelivr 提供, 自定义标识再增加 unpkg 的回退查询 */
    async function metadata(name: string, requested?: string): Promise<VersionMetadata> {
        const sources = requested === undefined
            ? [
                    { label: 'npm', url: `https://registry.npmjs.org/${encodeURIComponent(name)}` },
                    { label: 'jsDelivr', url: `https://data.jsdelivr.com/v1/package/npm/${name}` },
                ]
            : [
                    { label: 'npm', url: `https://registry.npmjs.org/${encodeURIComponent(name)}/${encodeURIComponent(requested)}` },
                    { label: 'jsDelivr', url: `https://data.jsdelivr.com/v1/package/resolve/npm/${name}@${encodeURIComponent(requested)}` },
                    { label: 'unpkg', url: `https://unpkg.com/${name}@${encodeURIComponent(requested)}/package.json` },
                ];
        const failures: string[] = [];
        for (const source of sources) {
            try {
                const data = await requestMetadata(source.url);
                if (requested !== undefined) {
                    if (typeof data.version === 'string' && resolvedVersionPattern.test(data.version)) return { version: data.version };
                    throw new Error('未找到对应版本');
                }
                const versions = Array.isArray(data.versions)
                    ? data.versions.filter((version): version is string => typeof version === 'string')
                    : isRecord(data.versions) ? Object.keys(data.versions) : [];
                if (versions.length) return { versions };
                throw new Error('缺少版本列表');
            }
            catch (cause) {
                failures.push(`${source.label}: ${cause instanceof Error ? cause.message : String(cause)}`);
            }
        }
        throw new Error(`${name}${requested === undefined ? '' : `@${requested}`} 版本查询失败, 已尝试 npm 与 CDN (${failures.join('; ')})`);
    }

    async function resolveVersion(key: DependencyKey, choice: VersionChoice): Promise<string> {
        const dependency = defaults[key];
        if (choice.mode === 'current') return dependency.version;
        if (choice.mode === 'custom') {
            // 不检查格式或主版本, 由查询服务将版本、标签或范围解析为已存在的确切版本
            if (!choice.version) throw new Error(`${dependency.label} 请输入需要查询的版本`);
            const data = await metadata(dependency.name, choice.version);
            if (!data.version) throw new Error(`${dependency.name}@${choice.version} 不存在`);
            return data.version;
        }
        if (choice.mode !== 'latest') throw new Error(`${dependency.label} 的版本选项无效`);
        const data = await metadata(dependency.name);
        if (!data.versions) throw new Error(`${dependency.name} 缺少版本列表`);
        // 排除预发布和其他主版本, 保存具体版本号而不是 CDN 浮动标签
        const major = dependency.version.split('.')[0];
        const versions = data.versions.filter((version) => stablePattern.test(version) && version.split('.')[0] === major);
        versions.sort((left, right) => {
            const a = left.split('.').map(Number);
            const b = right.split('.').map(Number);
            return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
        });
        const latest = versions.at(-1);
        if (!latest) throw new Error(`${dependency.name} 没有 ${major}.x 的稳定版本`);
        return latest;
    }

    /** 全部版本查询与持久化成功后才统一应用, 失败时保留原预览和数据 */
    async function save(choices: Record<DependencyKey, VersionChoice>) {
        if (saving.value) throw new Error('正在保存版本设置, 请稍候');
        saving.value = true;
        try {
            const preferences = createDefaults();
            for (const key of dependencyKeys) preferences.choices[key] = { mode: choices[key].mode, version: choices[key].version.trim() };
            const versions = await Promise.all(dependencyKeys.map(async (key) => resolveVersion(key, preferences.choices[key])));
            dependencyKeys.forEach((key, index) => {
                preferences.versions[key] = versions[index];
            });
            try {
                localStorage.setItem(storageKey, JSON.stringify({ format: 1, ...preferences }));
            }
            catch {
                throw new Error('浏览器无法保存版本设置, 请检查存储权限');
            }
            apply(preferences);
        }
        finally { saving.value = false; }
    }

    /** 清除浏览器覆盖项, 恢复项目自带版本与开发环境的本地产物 */
    function reset() {
        if (saving.value) throw new Error('正在保存版本设置, 请稍候');
        try {
            localStorage.removeItem(storageKey);
        }
        catch {
            throw new Error('浏览器无法清除版本设置, 请检查存储权限');
        }
        apply(createDefaults());
    }

    return { defaults, hasLocalForm, active, runtime, revision, saving, mount, unmount, save, reset };
}

export type DependencySettingsStore = ReturnType<typeof createDependencySettings>;

/** 复用站点级状态, 由各预览组件的挂载和卸载维护存储监听的生命周期 */
export function useDependencySettings(defaults: PlaygroundDependencies, hasLocalForm: boolean): DependencySettingsStore {
    let store = stores.get(defaults.form.name);
    if (!store) {
        store = createDependencySettings(defaults, hasLocalForm);
        stores.set(defaults.form.name, store);
    }
    return store;
}
