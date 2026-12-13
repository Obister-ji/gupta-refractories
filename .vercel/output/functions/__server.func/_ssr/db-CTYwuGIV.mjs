import { a as TSS_SERVER_FUNCTION, i as createServerFn } from "./server-CesTzqJy.mjs";
// node_modules/.nitro/vite/services/ssr/assets/db-CTYwuGIV.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchProductsServerFn_createServerFn_handler = createServerRpc({
	id: "2ce88e0e02dcc291d2ee595981e24eefb2a6864d27ec7aa541dffb170ea68bd6",
	name: "fetchProductsServerFn",
	filename: "src/lib/db.ts"
}, (opts) => fetchProductsServerFn.__executeServer(opts));
var fetchProductsServerFn = createServerFn({ method: "GET" }).handler(fetchProductsServerFn_createServerFn_handler, async () => {
	const { mongoGetProducts } = await import("./mongodb.server-DaZE77A_.mjs");
	return mongoGetProducts();
});
var fetchCategoriesServerFn_createServerFn_handler = createServerRpc({
	id: "45837a9b0bbf684060ef3424a1b52027a54d18242980a39ac1d8fc540a82b55e",
	name: "fetchCategoriesServerFn",
	filename: "src/lib/db.ts"
}, (opts) => fetchCategoriesServerFn.__executeServer(opts));
var fetchCategoriesServerFn = createServerFn({ method: "GET" }).handler(fetchCategoriesServerFn_createServerFn_handler, async () => {
	const { mongoGetCategories } = await import("./mongodb.server-DaZE77A_.mjs");
	return mongoGetCategories();
});
var fetchTestimonialsServerFn_createServerFn_handler = createServerRpc({
	id: "791caeb2243a088b1a39d9701c429875ad2a169b4e539b8b6cc3bf0005341258",
	name: "fetchTestimonialsServerFn",
	filename: "src/lib/db.ts"
}, (opts) => fetchTestimonialsServerFn.__executeServer(opts));
var fetchTestimonialsServerFn = createServerFn({ method: "GET" }).handler(fetchTestimonialsServerFn_createServerFn_handler, async () => {
	const { mongoGetTestimonials } = await import("./mongodb.server-DaZE77A_.mjs");
	return mongoGetTestimonials();
});
var fetchGalleryServerFn_createServerFn_handler = createServerRpc({
	id: "444b789d4ee5e3eb55eab7db8a9786bae95dfa6ef7f3ec270a24625522f3ba74",
	name: "fetchGalleryServerFn",
	filename: "src/lib/db.ts"
}, (opts) => fetchGalleryServerFn.__executeServer(opts));
var fetchGalleryServerFn = createServerFn({ method: "GET" }).handler(fetchGalleryServerFn_createServerFn_handler, async () => {
	const { mongoGetGallery } = await import("./mongodb.server-DaZE77A_.mjs");
	return mongoGetGallery();
});
var fetchPartnersServerFn_createServerFn_handler = createServerRpc({
	id: "9b02a8d6fa23d831c228bd7b253b9f9380a370b8594df60192c2eb02a336f6ad",
	name: "fetchPartnersServerFn",
	filename: "src/lib/db.ts"
}, (opts) => fetchPartnersServerFn.__executeServer(opts));
var fetchPartnersServerFn = createServerFn({ method: "GET" }).handler(fetchPartnersServerFn_createServerFn_handler, async () => {
	const { mongoGetPartners } = await import("./mongodb.server-DaZE77A_.mjs");
	return mongoGetPartners();
});
var submitQuoteServerFn_createServerFn_handler = createServerRpc({
	id: "0c6225067bd51c3e21b44e1c05f22636ba8c17fd8b38a261d04c1c4ddfa708f2",
	name: "submitQuoteServerFn",
	filename: "src/lib/db.ts"
}, (opts) => submitQuoteServerFn.__executeServer(opts));
var submitQuoteServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(submitQuoteServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoSaveQuoteRequest } = await import("./mongodb.server-DaZE77A_.mjs");
	return mongoSaveQuoteRequest(data);
});
var getAdminSessionServerFn_createServerFn_handler = createServerRpc({
	id: "7fc6461e0c05639dabf433c92c007294149306f2ad8e028520df87656ac009ed",
	name: "getAdminSessionServerFn",
	filename: "src/lib/db.ts"
}, (opts) => getAdminSessionServerFn.__executeServer(opts));
var getAdminSessionServerFn = createServerFn({ method: "GET" }).handler(getAdminSessionServerFn_createServerFn_handler, async () => {
	const { getAdminSessionFromCookie } = await import("./mongodb.server-DaZE77A_.mjs");
	return getAdminSessionFromCookie();
});
var loginAdminServerFn_createServerFn_handler = createServerRpc({
	id: "d76830f0bcc9bd5c196f84cf89629a032c3912d54d7cf86b56b5020b9b1c5d7b",
	name: "loginAdminServerFn",
	filename: "src/lib/db.ts"
}, (opts) => loginAdminServerFn.__executeServer(opts));
var loginAdminServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(loginAdminServerFn_createServerFn_handler, async ({ data }) => {
	const { authenticateAdmin } = await import("./mongodb.server-DaZE77A_.mjs");
	return authenticateAdmin(data.username, data.password);
});
var logoutAdminServerFn_createServerFn_handler = createServerRpc({
	id: "872bc8348b5e5987e10aa1bfea0272f8d75852161ccd2bc02d45857e38d4a72a",
	name: "logoutAdminServerFn",
	filename: "src/lib/db.ts"
}, (opts) => logoutAdminServerFn.__executeServer(opts));
var logoutAdminServerFn = createServerFn({ method: "POST" }).handler(logoutAdminServerFn_createServerFn_handler, async () => {
	const { clearAdminSessionCookie } = await import("./mongodb.server-DaZE77A_.mjs");
	clearAdminSessionCookie();
	return { ok: true };
});
var saveProductServerFn_createServerFn_handler = createServerRpc({
	id: "2d7bd190a0da5d8bb4a927ec0038f86318c96183028d0f0bea3a72d32563cfbf",
	name: "saveProductServerFn",
	filename: "src/lib/db.ts"
}, (opts) => saveProductServerFn.__executeServer(opts));
var saveProductServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(saveProductServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoSaveProduct } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoSaveProduct(data);
	return { ok: true };
});
var deleteProductServerFn_createServerFn_handler = createServerRpc({
	id: "5a6c3a59562d8bfa5ca42578e8bf9e2b1be8601020e3180e44813eb1d2d22d19",
	name: "deleteProductServerFn",
	filename: "src/lib/db.ts"
}, (opts) => deleteProductServerFn.__executeServer(opts));
var deleteProductServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(deleteProductServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoDeleteProduct } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoDeleteProduct(data.slug, data.isDefaultSlug ?? false);
	return { ok: true };
});
var saveCategoryServerFn_createServerFn_handler = createServerRpc({
	id: "455605b7203116353f5e024c8191d62dcced60476f81a778f00fe5e12bf690b5",
	name: "saveCategoryServerFn",
	filename: "src/lib/db.ts"
}, (opts) => saveCategoryServerFn.__executeServer(opts));
var saveCategoryServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(saveCategoryServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoSaveCategory } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoSaveCategory(data.category, data.isDelete ?? false);
	return { ok: true };
});
var saveTestimonialServerFn_createServerFn_handler = createServerRpc({
	id: "8087385297111c22922400eed6eacd5c94294298a644b944c93ab140868c2a44",
	name: "saveTestimonialServerFn",
	filename: "src/lib/db.ts"
}, (opts) => saveTestimonialServerFn.__executeServer(opts));
var saveTestimonialServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(saveTestimonialServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoSaveTestimonial } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoSaveTestimonial(data);
	return { ok: true };
});
var deleteTestimonialServerFn_createServerFn_handler = createServerRpc({
	id: "46ec334e087b885f094c60633163fdc23aac1fd46da657b8589ced8f567b613e",
	name: "deleteTestimonialServerFn",
	filename: "src/lib/db.ts"
}, (opts) => deleteTestimonialServerFn.__executeServer(opts));
var deleteTestimonialServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(deleteTestimonialServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoDeleteTestimonial } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoDeleteTestimonial(data.id);
	return { ok: true };
});
var saveGalleryServerFn_createServerFn_handler = createServerRpc({
	id: "295659c144667ef28efb1fb1e34892feed1928cde1301f77e95cfbaa258423e6",
	name: "saveGalleryServerFn",
	filename: "src/lib/db.ts"
}, (opts) => saveGalleryServerFn.__executeServer(opts));
var saveGalleryServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(saveGalleryServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoSaveGallery } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoSaveGallery(data);
	return { ok: true };
});
var deleteGalleryServerFn_createServerFn_handler = createServerRpc({
	id: "bb91d0bfe1d5d827855f12cedbeb27b46eeb1182cbaf0eb1f7af2b82279ca241",
	name: "deleteGalleryServerFn",
	filename: "src/lib/db.ts"
}, (opts) => deleteGalleryServerFn.__executeServer(opts));
var deleteGalleryServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(deleteGalleryServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoDeleteGallery } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoDeleteGallery(data.id);
	return { ok: true };
});
var savePartnerServerFn_createServerFn_handler = createServerRpc({
	id: "83a444206893bd2df97b246e7226c81a95bf52c42cf39f60ffd97205b839adc8",
	name: "savePartnerServerFn",
	filename: "src/lib/db.ts"
}, (opts) => savePartnerServerFn.__executeServer(opts));
var savePartnerServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(savePartnerServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoSavePartner } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoSavePartner(data);
	return { ok: true };
});
var deletePartnerServerFn_createServerFn_handler = createServerRpc({
	id: "852ad86ee7071574f30dfbf94299837c45d85a4caf0f7bd4e31110bac2dddc67",
	name: "deletePartnerServerFn",
	filename: "src/lib/db.ts"
}, (opts) => deletePartnerServerFn.__executeServer(opts));
var deletePartnerServerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(deletePartnerServerFn_createServerFn_handler, async ({ data }) => {
	const { mongoDeletePartner } = await import("./mongodb.server-DaZE77A_.mjs");
	await mongoDeletePartner(data.id);
	return { ok: true };
});
export { deleteGalleryServerFn_createServerFn_handler, deletePartnerServerFn_createServerFn_handler, deleteProductServerFn_createServerFn_handler, deleteTestimonialServerFn_createServerFn_handler, fetchCategoriesServerFn_createServerFn_handler, fetchGalleryServerFn_createServerFn_handler, fetchPartnersServerFn_createServerFn_handler, fetchProductsServerFn_createServerFn_handler, fetchTestimonialsServerFn_createServerFn_handler, getAdminSessionServerFn_createServerFn_handler, loginAdminServerFn_createServerFn_handler, logoutAdminServerFn_createServerFn_handler, saveCategoryServerFn_createServerFn_handler, saveGalleryServerFn_createServerFn_handler, savePartnerServerFn_createServerFn_handler, saveProductServerFn_createServerFn_handler, saveTestimonialServerFn_createServerFn_handler, submitQuoteServerFn_createServerFn_handler };
