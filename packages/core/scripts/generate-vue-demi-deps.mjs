import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

/** 当前脚本目录, 以及需要扫描的 Core 源码根目录 */
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

/**
 * 生成给 Vue 3 兼容插件使用的依赖清单
 * 该文件由构建流程刷新, 不应手动维护
 */
const outputFile = resolve(root, './plugins/vue-demi3/deps.json');

/** 仅扫描会包含 TypeScript import 声明的源文件, 跳过构建产物与依赖目录 */
const sourceExtensions = new Set(['.ts', '.tsx']);
const ignoredDirectories = new Set(['dist', 'node_modules']);

/**
 * 分开记录运行时与类型导入: 运行时列表用于生成兼容模块的实际导出,
 * 类型列表则用于保留 TypeScript 类型转发
 */
const runtimeImports = new Set();
const typeImports = new Set();
/** 由兼容模块自行实现的导出, 不从 Vue 转发 */
const blackImports = new Set(['set', 'del']);

/**
 * 从一条 `vue-demi` import 中收集原始导出名
 * 例如 `set as setAttr` 记录为 `set`, 而不是本地别名 `setAttr`
 */
function collectImport(importClause) {
    if (!importClause) return;

    if (importClause.name) {
        runtimeImports.add('default');
    }

    if (!importClause.namedBindings) return;

    /** 命名空间导入无法枚举具体成员, 用 `*` 保留其依赖语义 */
    if (ts.isNamespaceImport(importClause.namedBindings)) {
        runtimeImports.add('*');
        return;
    }

    for (const specifier of importClause.namedBindings.elements) {
        const name = specifier.propertyName?.text || specifier.name.text;
        if (blackImports.has(name)) continue;

        const imports = importClause.isTypeOnly || specifier.isTypeOnly
            ? typeImports
            : runtimeImports;
        imports.add(name);
    }
}

/** 使用 TypeScript AST 解析文件, 避免正则处理多行或 type-only import 时出错 */
function collectFile(file) {
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, false);

    for (const statement of source.statements) {
        if (!ts.isImportDeclaration(statement) || statement.moduleSpecifier.text !== 'vue-demi') continue;
        collectImport(statement.importClause);
    }
}

/** 递归扫描 Core 源码目录并交给 AST 解析器处理 */
function walk(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = resolve(directory, entry.name);

        if (entry.isDirectory()) {
            if (!ignoredDirectories.has(entry.name)) walk(path);
        }
        else if (sourceExtensions.has(extname(entry.name))) {
            collectFile(path);
        }
    }
}

walk(root);

/** 排序后输出, 确保源文件扫描顺序变化不会造成无意义的 JSON diff */
const dependencies = {
    runtime: [...runtimeImports].sort(),
    types: [...typeImports].sort(),
};

writeFileSync(outputFile, `${JSON.stringify(dependencies, null, 4)}\n`);
