import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import esbuild from "rollup-plugin-esbuild";
import license from "rollup-plugin-license";

// esbuild ignores the target in tsconfig.json, keep both in sync
const target = "es2022";

// licenceFile: whether the licences of bundled third-party packages go into <file>.LICENCE.txt,
// otherwise the build fails if the bundle contains any third-party package
const bundle = (input, file, { licenceFile }) => ({
	input,
	output: { file, format: "iife" },
	plugins: [
		esbuild({ target }),
		resolve(),
		license({
			thirdParty: licenceFile ? {
				output: `./${file}.LICENCE.txt`, // the plugin needs a directory in the path
				allow: {
					test: "(MIT OR ISC OR 0BSD OR BSD-2-Clause OR BSD-3-Clause OR Apache-2.0)",
					failOnUnlicensed: true,
					failOnViolation: true,
				},
			} : dependencies => {
				if (dependencies.length)
					throw new Error(`${file} has no licence file, but bundles ${dependencies.map(dependency => dependency.name).join(", ")}`);
			},
		}),
		terser({
			format: {
				// third-party licence comments are replaced by the licence file
				comments: false,
				preamble: [
					"// Copyright (c) 2023-2026 Stephan Spengler",
					...(licenceFile ? [`// For third-party licences see ${file}.LICENCE.txt`] : []),
				].join("\n"),
			},
		}),
	],
});

export default [
	bundle("./ts/index.ts", "script.js", { licenceFile: true }),
	// the solver bundles no third-party packages
	bundle("./ts/solver.ts", "solver.js", { licenceFile: false }),
];
