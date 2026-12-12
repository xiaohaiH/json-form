import type { DependencySettingsStore } from '../dependencies';

/** 面板仅操作站点级设置, iframe 的重载与源码由各预览组件维护 */
export interface DependencySettingsProps {
    settings: DependencySettingsStore;
}
