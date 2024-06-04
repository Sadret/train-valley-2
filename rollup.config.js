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
		// 		preamble: "// Copyright (c) 2024 Stephan Spengler",
		// 	},
		// }),
	],
}, {
	input: "./ts/solver.ts",
	output: [{
		file: "./solver.js",
		format: "iife",
		name: "Solver",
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
		// 		preamble: "// Copyright (c) 2024 Stephan Spengler",
		// 	},
		// }),
	],
}, ];
