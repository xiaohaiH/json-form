import type { ComputedRef, Ref } from 'vue';

// #region customRenderSlotOption
/** CustomRender 的 render 函数参数 */
export interface CustomRenderSlotOption {
    /** 当前字段的完整配置 */
    props: Record<string, unknown>;
    /** 当前字段状态与操作方法 */
    plain: PlainReturnValue;
    /** 实际传递给 ElFormItem 的属性 */
    formItemProps: Ref<Record<string, unknown>>;
}
// #endregion customRenderSlotOption

// #region slotProps
/** 字段 slots 与 itemSlots 函数接收的基础参数 */
export interface SlotProps {
    /** 当前字段的完整配置 */
    props: Record<string, unknown>;
    /** 当前字段状态与操作方法 */
    plain: PlainReturnValue;
}
// #endregion slotProps

// #region plain
/** usePlain 返回的常用公开成员 */
export interface PlainReturnValue {
    /** 当前字段值; 读取和赋值都通过 `.value` 进行 */
    checked: Ref<unknown>;
    /** 是否正在获取异步选项 */
    loading: Ref<boolean>;
    /** 最终用于渲染的选项: 异步选项优先于静态 options */
    finalOption: ComputedRef<unknown[]>;
    /** 主动更新字段值 */
    change: (value: unknown) => void;
    /** 主动重新获取异步选项 */
    getOptions: (trigger?: 'initial' | 'depend' | 'other', option?: { filterValue?: string }) => Promise<void>;
    /** 触发表单搜索流程 */
    search: () => void;
    /** 将字段恢复到初始值或默认值 */
    reset: () => void;
    /** 表单级只读状态 */
    globalReadonly: Ref<boolean | undefined>;
    /** 表单级禁用状态 */
    globalDisabled: Ref<boolean | undefined>;
}
// #endregion plain
