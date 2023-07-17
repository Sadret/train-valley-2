import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

export default [{
	input: "./ts/index.ts",
	output: [{
		file: "./script.js",
	}],
	plugins: [
		resolve(),
		typescript(),
		terser({
			format: {
				preamble: "// Copyright (c) 2023 Stephan Spengler",
			},
		}),
	],
}, ];
