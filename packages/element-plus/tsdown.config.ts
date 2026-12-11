import { defineConfig } from 'tsdown';
import Vue from 'unplugin-vue/rolldown';

export default defineConfig({
    entry: ['./src/index.ts'],
    clean: false,
    // external: ['vue', /^element-plus/],
    tsconfig: './tsconfig.app.json',
    platform: 'browser',
    deps: {
        neverBundle: ['vue', /^element-plus/],
    },
    // plugins: [Vue({  })],
    dts: { vue: true, emitDtsOnly: true },
});
