import commonjs from '@rollup/plugin-commonjs';
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

export default [{
	input: "./ts/index.ts",
	output: [{
		file: "./script.js",
		format: "iife",
		globals: {
			fs: 'null',
			child_process: 'null',
		},
	}],
	external: ['fs', 'child_process'],
	plugins: [
		typescript(),
		resolve(),
		commonjs(),
		// terser({
		// 	format: {
		// 		preamble: "// Copyright (c) 2023 Stephan Spengler",
		// 	},
		// }),
	],
}, ];
