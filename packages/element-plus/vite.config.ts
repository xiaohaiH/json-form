import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import dts from 'unplugin-dts/vite';
import type { UserConfig } from 'vite';
import { defineConfig } from 'vite';
import { vueDemi3 } from '../core/plugins/vue-demi3/index';
import pkgJson from './package.json';

const external = ['vue', 'element-plus'];
const globals = { 'vue': 'Vue', 'element-plus': 'ElementPlus' };
const pkg = pkgJson.publishConfig || pkgJson;

function outputFileName(name: string) {
    return name.replace(/^dist\//, '');
}

const __dirname = fileURLToPath(new URL('.', import.meta.url));

/**
 * @file vite 环境配置
 */
// https://vitejs.dev/config/
export default defineConfig((env) => {
    return {
        define: {
            'process.env.NODE_ENV': env.command === 'build' ? JSON.stringify('production') : JSON.stringify('development'),
        },
        plugins: [
            vueDemi3(),
            vue(),
            vueJsx(),
            dts({
                tsconfigPath: './tsconfig.app.json',
                // compilerOptions: {
                //     // fix: TS2883: The inferred type of '__VLS_export' cannot be named without a reference to 'LooseRequired' from '.pnpm/@vue+shared@3.5.26/node_modules/@vue/shared'.
                //     // external: ['@vue/shared'],
                // },
                // insertTypesEntry: true,
                // rollupTypes: true,
            }),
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
    } as UserConfig;
});
