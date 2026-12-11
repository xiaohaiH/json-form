import { resolve } from 'node:path';
import dts from 'unplugin-dts/vite';
import type { PluginOption } from 'vite';
import { defineConfig, version } from 'vite';
import ViteInspect from 'vite-plugin-inspect';
import { createVuePlugin } from 'vite-plugin-vue2';
import pkgJson from './package.json';

const external = ['vue', 'vue-demi', 'element-ui'];
const globals = { 'vue': 'Vue', 'vue-demi': 'VueDemi', 'element-ui': 'ELEMENT' };
const pkg = pkgJson.publishConfig || pkgJson;

function outputFileName(name: string) {
    return name.replace(/^dist\//, '');
}

/**
 * @file vite 环境配置
 */
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        {
            ...createVuePlugin({
                jsx: true,
            }),
            // fix: vite8.x 采用 oxc, 弃用了 esbuild
            config() {
                return {
                    oxc: {
                        include: /\.ts$/,
                        exclude: /\.(tsx|jsx)$/,
                    },
                };
            },
        },
        dts({
            tsconfigPath: './tsconfig.app.json',
            aliasesExclude: ['vue-demi'],
            // compilerOptions: {
            //     // fix: TS2883: The inferred type of '__VLS_export' cannot be named without a reference to 'LooseRequired' from '.pnpm/@vue+shared@3.5.26/node_modules/@vue/shared'.
            //     // external: ['@vue/shared'],
            // },
            // rollupTypes: true,
        }),
        // ViteInspect({ build: true, outputDir: '.vite-inspect' }),
    ],
    optimizeDeps: {
        exclude: ['vue-demi'],
    },
    // resolve: {
    //     // fix: TS2883: The inferred type of '__VLS_export' cannot be named without a reference to 'LooseRequired' from '.pnpm/@vue+shared@3.5.26/node_modules/@vue/shared'.
    //     // preserveSymlinks: false,
    // },
    build: {
        lib: {
            entry: resolve(__dirname, './src/index.ts'),
            name: 'JSONForm',
            fileName: 'index',
        },
        outDir: 'dist',
        rolldownOptions: {
            external,
            output: [
                {
                    entryFileNames: outputFileName(pkg.module),
                    format: 'esm',
                },
                {
                    entryFileNames: outputFileName(pkg.main),
                    format: 'cjs',
                    exports: 'named',
                },
                {
                    entryFileNames: outputFileName(pkg.unpkg),
                    format: 'umd',
                    name: 'JSONForm',
                    globals,
                },
            ],
        },
    },
});
