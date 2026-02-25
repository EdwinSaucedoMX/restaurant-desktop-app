import type { Configuration } from "webpack";
import path from "path";

import { rendererRules } from "./webpack.rules";
import { plugins } from "./webpack.plugins";

const isDev = process.env.NODE_ENV !== "production";

export const rendererConfig: Configuration = {
	devtool: isDev ? "source-map" : false,
	module: {
		rules: rendererRules,
	},
	plugins,
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "src"),
			"tiny-warning$": path.resolve(__dirname, "node_modules", "tiny-warning", "dist", "tiny-warning.cjs.js"),
		},
		extensions: [".js", ".ts", ".jsx", ".tsx", ".css"],
	},
};
