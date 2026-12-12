// node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-penHy8YS.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "E:/web devlopment/sarvagya/gupta-refractories/src/routes/__root.tsx",
		children: [
			"/",
			"/admin",
			"/robots.txt",
			"/sitemap.xml",
			"/products/$category"
		],
		preloads: ["/assets/index-S9nRHNe0.js"],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-S9nRHNe0.js"
		} }]
	},
	"/": {
		filePath: "E:/web devlopment/sarvagya/gupta-refractories/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-D0I_Yp6L.js",
			"/assets/footer-kgtVwVFo.js",
			"/assets/product-row-mK9WlAt1.js",
			"/assets/contact-Cy80bgIM.js"
		]
	},
	"/admin": {
		filePath: "E:/web devlopment/sarvagya/gupta-refractories/src/routes/admin.tsx",
		children: void 0,
		preloads: ["/assets/admin-CX6LlwW4.js", "/assets/footer-kgtVwVFo.js"]
	},
	"/products/$category": {
		filePath: "E:/web devlopment/sarvagya/gupta-refractories/src/routes/products.$category.tsx",
		children: ["/products/$category/$product"],
		preloads: [
			"/assets/products._category-tNWdUidP.js",
			"/assets/footer-kgtVwVFo.js",
			"/assets/contact-Cy80bgIM.js",
			"/assets/product-row-mK9WlAt1.js"
		]
	},
	"/products/$category/$product": {
		filePath: "E:/web devlopment/sarvagya/gupta-refractories/src/routes/products.$category.$product.tsx",
		children: void 0,
		preloads: ["/assets/products._category._product-BTT-ASFm.js"]
	}
} });
export { tsrStartManifest };
