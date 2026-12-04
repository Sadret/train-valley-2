import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import esbuild from "rollup-plugin-esbuild";
import license from "rollup-plugin-license";

// esbuild ignores the target in tsconfig.json, keep both in sync
const target = "es2022";

const bundle = (input, file, name) => ({
	input,
	output: { file, format: "iife", name },
	plugins: [
		esbuild({ target }),
		resolve(),
		license({
			thirdParty: {
				output: `./${file}.LICENCE.txt`, // the plugin needs a directory in the path
				allow: {
					test: "(MIT OR ISC OR 0BSD OR BSD-2-Clause OR BSD-3-Clause OR Apache-2.0)",
					failOnUnlicensed: true,
					failOnViolation: true,
				},
			},
		}),
		terser({
			format: {
				// third-party licence comments are replaced by the licence file
				comments: false,
				preamble: [
					"// Copyright (c) 2023-2026 Stephan Spengler",
					`// For third-party licences see ${file}.LICENCE.txt`,
				].join("\n"),
			},
		}),
	],
});

export default [
	bundle("./ts/index.ts", "script.js"),
	bundle("./ts/solver.ts", "solver.js", "Solver"),
];
