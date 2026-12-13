import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { t as require_lib } from "../_libs/mongodb.mjs";
import { c as getCookie, l as setCookie, s as deleteCookie } from "./server-CesTzqJy.mjs";
import { t as testimonials } from "./testimonials-BvGD7psq.mjs";
// node_modules/.nitro/vite/services/ssr/assets/mongodb.server-DaZE77A_.js
var import_lib = require_lib();
var envLoaded = false;
function loadServerEnvOnce() {
	if (envLoaded) return;
	envLoaded = true;
	const files = [".env", ".env.local"];
	const fileValues = {};
	for (const file of files) {
		const filePath = resolve(process.cwd(), file);
		if (!existsSync(filePath)) continue;
		try {
			const content = readFileSync(filePath, "utf8");
			for (const rawLine of content.split(/\r?\n/)) {
				const line = rawLine.trim();
				if (!line || line.startsWith("#")) continue;
				const eqIdx = line.indexOf("=");
				if (eqIdx <= 0) continue;
				const key = line.slice(0, eqIdx).trim();
				let value = line.slice(eqIdx + 1).trim();
				if (value.startsWith("\"") && value.endsWith("\"") || value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
				fileValues[key] = value;
			}
		} catch {}
	}
	for (const [key, value] of Object.entries(fileValues)) if (process.env[key] === void 0 || process.env[key] === "") process.env[key] = value;
}
var DEFAULT_DB_NAME = "gupta_refractories";
var ADMIN_COOKIE_NAME = "gr_admin_session";
var SESSION_TTL_MS = 6048e5;
var defaultDbCategories = [
	{
		slug: "tiles",
		name: "Tiles",
		blurb: "Large-format porcelain and vitrified surfaces, specified for homes and institutions alike."
	},
	{
		slug: "sanitaryware",
		name: "Sanitaryware & CP Fittings",
		blurb: "Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use."
	},
	{
		slug: "refractories",
		name: "Refractories",
		blurb: "The craft we began with — linings and shapes engineered to hold their form at temperature."
	},
	{
		slug: "water-tanks",
		name: "Water Tanks",
		blurb: "UV-stabilised storage in every capacity, delivered across Bundelkhand."
	},
	{
		slug: "boards",
		name: "Hilux & Hicem Boards",
		blurb: "Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions."
	},
	{
		slug: "ac-sheets",
		name: "AC Sheets",
		blurb: "Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure."
	},
	{
		slug: "stone",
		name: "Kota Stone & Granite",
		blurb: "Hand-selected slabs, cut and finished for flooring, staircases and elevations."
	},
	{
		slug: "pipes",
		name: "SWG & CI Pipes",
		blurb: "Sanitary and cast iron pipework sized for institutional and municipal projects."
	},
	{
		slug: "paints",
		name: "Paints",
		blurb: "The full interior and exterior range, with shade guidance from our Jhansi counter."
	},
	{
		slug: "cement",
		name: "Cement & Putty",
		blurb: "White cement, wall putty and grey cement stocked in depth, ready for site schedules."
	}
];
var defaultPartnersSeed = [
	{
		name: "AGL Tiles",
		logoUrl: ""
	},
	{
		name: "Hindware",
		logoUrl: ""
	},
	{
		name: "Sona",
		logoUrl: ""
	},
	{
		name: "Asian Paints",
		logoUrl: ""
	},
	{
		name: "JK Cement",
		logoUrl: ""
	},
	{
		name: "Ramco (Hicem/Hilux)",
		logoUrl: ""
	}
];
var globalForMongo = globalThis;
function isMongoConfigured() {
	loadServerEnvOnce();
	return Boolean(process.env["MONGODB_URI"]?.trim());
}
function resolveDbName(uri) {
	const explicit = process.env["MONGODB_DB_NAME"]?.trim();
	if (explicit) return explicit;
	try {
		const normalized = uri.replace(/^mongodb(\+srv)?:\/\//, "http://");
		const pathName = new URL(normalized).pathname.replace(/^\/+/, "").split("/")[0];
		if (pathName) return pathName;
	} catch {}
	return DEFAULT_DB_NAME;
}
async function ensureIndexesAndSeed(db) {
	if (!globalForMongo._mongoInitPromise) globalForMongo._mongoInitPromise = (async () => {
		await Promise.all([
			db.collection("categories").createIndex({ slug: 1 }, { unique: true }),
			db.collection("products").createIndex({ slug: 1 }, { unique: true }),
			db.collection("products").createIndex({ categorySlug: 1 }),
			db.collection("admins").createIndex({ username: 1 }, { unique: true })
		]);
		const meta = db.collection("_meta");
		if (!await meta.findOne({ _id: "initial_seed_v1" })) {
			const now = /* @__PURE__ */ new Date();
			if (await db.collection("categories").countDocuments() === 0) await db.collection("categories").insertMany(defaultDbCategories.map((c, idx) => ({
				...c,
				createdAt: new Date(now.getTime() + idx)
			})));
			if (await db.collection("testimonials").countDocuments() === 0) await db.collection("testimonials").insertMany(testimonials.map((t, idx) => ({
				...t,
				createdAt: new Date(now.getTime() + idx)
			})));
			if (await db.collection("partners").countDocuments() === 0) await db.collection("partners").insertMany(defaultPartnersSeed.map((p, idx) => ({
				...p,
				createdAt: new Date(now.getTime() + idx)
			})));
			await meta.updateOne({ _id: "initial_seed_v1" }, { $setOnInsert: {
				_id: "initial_seed_v1",
				seededAt: now
			} }, { upsert: true });
		}
	})().catch((err) => {
		globalForMongo._mongoInitPromise = void 0;
		throw err;
	});
	await globalForMongo._mongoInitPromise;
}
async function getMongoDb() {
	loadServerEnvOnce();
	const uri = process.env["MONGODB_URI"]?.trim();
	if (!uri) return null;
	if (!globalForMongo._mongoClientPromise) globalForMongo._mongoClientPromise = new import_lib.MongoClient(uri, { maxPoolSize: 10 }).connect().catch((err) => {
		globalForMongo._mongoClientPromise = void 0;
		throw err;
	});
	const db = (await globalForMongo._mongoClientPromise).db(resolveDbName(uri));
	await ensureIndexesAndSeed(db);
	return db;
}
function getSessionSecret() {
	loadServerEnvOnce();
	return process.env["ADMIN_SESSION_SECRET"]?.trim() || process.env["ADMIN_PASSWORD"]?.trim() || process.env["MONGODB_URI"]?.trim() || "gupta-refractories-dev-session-secret";
}
function signToken(payload) {
	const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
	return `${encoded}.${createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url")}`;
}
function verifyToken(token) {
	if (!token) return null;
	const parts = token.split(".");
	if (parts.length !== 2) return null;
	const [encoded, sig] = parts;
	if (!encoded || !sig) return null;
	const expectedSig = createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
	const sigBuf = Buffer.from(sig, "utf8");
	const expectedBuf = Buffer.from(expectedSig, "utf8");
	if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) return null;
	try {
		const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
		if (typeof parsed.u !== "string" || typeof parsed.exp !== "number") return null;
		if (parsed.exp <= Date.now()) return null;
		return {
			u: parsed.u,
			exp: parsed.exp
		};
	} catch {
		return null;
	}
}
function verifyScryptHash(password, storedHash) {
	const parts = storedHash.split(":");
	if (parts.length !== 2) return false;
	const [salt, hex] = parts;
	if (!salt || !hex) return false;
	try {
		const derived = scryptSync(password, salt, 64);
		const expected = Buffer.from(hex, "hex");
		return derived.length === expected.length && timingSafeEqual(derived, expected);
	} catch {
		return false;
	}
}
function safeEqualStrings(a, b) {
	const bufA = Buffer.from(a, "utf8");
	const bufB = Buffer.from(b, "utf8");
	return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}
function getAdminSessionFromCookie() {
	const configured = isMongoConfigured();
	const payload = verifyToken(getCookie(ADMIN_COOKIE_NAME));
	if (!payload) return {
		authenticated: false,
		configured
	};
	return {
		authenticated: true,
		configured,
		username: payload.u
	};
}
function requireAdminSession() {
	const session = getAdminSessionFromCookie();
	if (!session.authenticated || !session.username) throw new Error("Unauthorized: admin session required.");
	return { username: session.username };
}
async function authenticateAdmin(usernameInput, passwordInput) {
	loadServerEnvOnce();
	const username = usernameInput.trim();
	const password = passwordInput;
	if (!username || !password) return {
		ok: false,
		error: "Username and password are required."
	};
	let matched = false;
	let hasConfiguredAuth = false;
	const db = await getMongoDb();
	if (db) {
		const adminDoc = await db.collection("admins").findOne({ $or: [{ username: username.toLowerCase() }, { email: username.toLowerCase() }] });
		if (adminDoc) {
			hasConfiguredAuth = true;
			matched = verifyScryptHash(password, adminDoc.passwordHash);
		}
	}
	const envPassword = process.env["ADMIN_PASSWORD"]?.trim();
	const envUsername = (process.env["ADMIN_USERNAME"]?.trim() || process.env["ADMIN_EMAIL"]?.trim() || "admin").toLowerCase();
	if (envPassword) {
		hasConfiguredAuth = true;
		if (!matched && username.toLowerCase() === envUsername && safeEqualStrings(password, envPassword)) matched = true;
	}
	if (!hasConfiguredAuth) return {
		ok: false,
		error: "Admin credentials are not configured. Set ADMIN_USERNAME and ADMIN_PASSWORD in your environment variables."
	};
	if (!matched) return {
		ok: false,
		error: "Invalid credentials."
	};
	const token = signToken({
		u: username,
		exp: Date.now() + SESSION_TTL_MS
	});
	setCookie(ADMIN_COOKIE_NAME, token, {
		httpOnly: true,
		sameSite: "lax",
		path: "/",
		secure: true,
		maxAge: Math.floor(SESSION_TTL_MS / 1e3)
	});
	return { ok: true };
}
function clearAdminSessionCookie() {
	deleteCookie(ADMIN_COOKIE_NAME, { path: "/" });
}
function mapProductDoc(doc) {
	const result = {
		id: doc._id.toString(),
		name: doc.name,
		slug: doc.slug,
		categorySlug: doc.categorySlug ?? doc.category_slug ?? "tiles",
		categoryName: doc.categoryName ?? doc.category_name ?? "Tiles",
		brand: doc.brand,
		image: doc.image ?? doc.image_url ?? "/logo.jpg"
	};
	if (typeof doc.price === "number") result.price = doc.price;
	if (doc.unit) result.unit = doc.unit;
	if (doc.badge) result.badge = doc.badge;
	if (doc.color) result.color = doc.color;
	if (doc.size) result.size = doc.size;
	if (doc.finish) result.finish = doc.finish;
	if (doc.description) result.description = doc.description;
	return result;
}
async function mongoGetProducts() {
	const db = await getMongoDb();
	if (!db) return {
		configured: false,
		items: null,
		deletedSlugs: []
	};
	const docs = await db.collection("products").find({}).sort({
		createdAt: 1,
		_id: 1
	}).toArray();
	const deletedSlugs = [];
	const items = [];
	for (const doc of docs) if (doc._deleted) deletedSlugs.push(doc.slug);
	else items.push(mapProductDoc(doc));
	return {
		configured: true,
		items,
		deletedSlugs
	};
}
async function mongoSaveProduct(input) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	const targetSlug = input.originalSlug || input.slug;
	const doc = {
		name: input.name,
		slug: input.slug,
		categorySlug: input.categorySlug,
		categoryName: input.categoryName,
		brand: input.brand,
		price: typeof input.price === "number" ? input.price : null,
		unit: input.unit ?? "per sq ft",
		badge: input.badge ?? null,
		color: input.color ?? "White",
		size: input.size ?? null,
		finish: input.finish ?? "Matt",
		description: input.description ?? "",
		image: input.image || "/logo.jpg",
		updatedAt: /* @__PURE__ */ new Date()
	};
	await db.collection("products").updateOne({ slug: targetSlug }, {
		$set: doc,
		$unset: { _deleted: "" },
		$setOnInsert: { createdAt: /* @__PURE__ */ new Date() }
	}, { upsert: true });
}
async function mongoDeleteProduct(slug, isDefaultSlug = false) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (isDefaultSlug) await db.collection("products").updateOne({ slug }, {
		$set: {
			slug,
			_deleted: true,
			updatedAt: /* @__PURE__ */ new Date()
		},
		$setOnInsert: { createdAt: /* @__PURE__ */ new Date() }
	}, { upsert: true });
	else await db.collection("products").deleteOne({ slug });
}
async function mongoSaveQuoteRequest(quote) {
	const db = await getMongoDb();
	if (!db) return { configured: false };
	await db.collection("quotes").insertOne({
		name: quote.name,
		phone: quote.phone,
		email: quote.email,
		delivery_location: quote.delivery_location,
		notes: quote.notes,
		cart_items: quote.cart_items,
		status: "pending",
		createdAt: /* @__PURE__ */ new Date()
	});
	return { configured: true };
}
async function mongoGetTestimonials() {
	const db = await getMongoDb();
	if (!db) return {
		configured: false,
		items: null
	};
	return {
		configured: true,
		items: (await db.collection("testimonials").find({}).sort({
			createdAt: 1,
			_id: 1
		}).toArray()).map((d) => ({
			id: d._id.toString(),
			quote: d.quote,
			name: d.name,
			role: d.role
		}))
	};
}
async function mongoSaveTestimonial(input) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (input.id && import_lib.ObjectId.isValid(input.id)) await db.collection("testimonials").updateOne({ _id: new import_lib.ObjectId(input.id) }, { $set: {
		quote: input.quote,
		name: input.name,
		role: input.role,
		updatedAt: /* @__PURE__ */ new Date()
	} });
	else await db.collection("testimonials").insertOne({
		quote: input.quote,
		name: input.name,
		role: input.role,
		createdAt: /* @__PURE__ */ new Date()
	});
}
async function mongoDeleteTestimonial(id) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (import_lib.ObjectId.isValid(id)) await db.collection("testimonials").deleteOne({ _id: new import_lib.ObjectId(id) });
}
async function mongoGetGallery() {
	const db = await getMongoDb();
	if (!db) return {
		configured: false,
		items: null,
		deletedDefaultIds: []
	};
	const docs = await db.collection("gallery").find({}).sort({
		createdAt: 1,
		_id: 1
	}).toArray();
	const deletedDefaultIds = [];
	const items = [];
	for (const d of docs) if (d._deleted && d.defaultId) deletedDefaultIds.push(d.defaultId);
	else if (!d._deleted) items.push({
		id: d.defaultId ?? d._id.toString(),
		src: d.src ?? d.image_url ?? "",
		alt: d.alt ?? d.alt_text ?? ""
	});
	return {
		configured: true,
		items,
		deletedDefaultIds
	};
}
async function mongoSaveGallery(input) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (input.id && input.id.startsWith("default-")) await db.collection("gallery").updateOne({ defaultId: input.id }, {
		$set: {
			defaultId: input.id,
			src: input.src,
			alt: input.alt,
			updatedAt: /* @__PURE__ */ new Date()
		},
		$unset: { _deleted: "" },
		$setOnInsert: { createdAt: /* @__PURE__ */ new Date() }
	}, { upsert: true });
	else if (input.id && import_lib.ObjectId.isValid(input.id)) await db.collection("gallery").updateOne({ _id: new import_lib.ObjectId(input.id) }, { $set: {
		src: input.src,
		alt: input.alt,
		updatedAt: /* @__PURE__ */ new Date()
	} });
	else await db.collection("gallery").insertOne({
		src: input.src,
		alt: input.alt,
		createdAt: /* @__PURE__ */ new Date()
	});
}
async function mongoDeleteGallery(id) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (id.startsWith("default-")) await db.collection("gallery").updateOne({ defaultId: id }, {
		$set: {
			defaultId: id,
			_deleted: true,
			updatedAt: /* @__PURE__ */ new Date()
		},
		$setOnInsert: { createdAt: /* @__PURE__ */ new Date() }
	}, { upsert: true });
	else if (import_lib.ObjectId.isValid(id)) await db.collection("gallery").deleteOne({ _id: new import_lib.ObjectId(id) });
}
async function mongoGetPartners() {
	const db = await getMongoDb();
	if (!db) return {
		configured: false,
		items: null
	};
	return {
		configured: true,
		items: (await db.collection("partners").find({}).sort({
			createdAt: 1,
			_id: 1
		}).toArray()).map((d) => ({
			id: d._id.toString(),
			name: d.name,
			logoUrl: d.logoUrl ?? d.logo_url ?? ""
		}))
	};
}
async function mongoSavePartner(input) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (input.id && import_lib.ObjectId.isValid(input.id)) await db.collection("partners").updateOne({ _id: new import_lib.ObjectId(input.id) }, { $set: {
		name: input.name,
		logoUrl: input.logoUrl,
		updatedAt: /* @__PURE__ */ new Date()
	} });
	else await db.collection("partners").insertOne({
		name: input.name,
		logoUrl: input.logoUrl,
		createdAt: /* @__PURE__ */ new Date()
	});
}
async function mongoDeletePartner(id) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (import_lib.ObjectId.isValid(id)) await db.collection("partners").deleteOne({ _id: new import_lib.ObjectId(id) });
}
async function mongoGetCategories() {
	const db = await getMongoDb();
	if (!db) return {
		configured: false,
		items: null
	};
	return {
		configured: true,
		items: (await db.collection("categories").find({}).sort({
			createdAt: 1,
			_id: 1
		}).toArray()).map((d) => {
			const cat = {
				slug: d.slug,
				name: d.name
			};
			if (d.blurb !== void 0) cat.blurb = d.blurb;
			return cat;
		})
	};
}
async function mongoSaveCategory(category, isDelete = false) {
	requireAdminSession();
	const db = await getMongoDb();
	if (!db) throw new Error("MongoDB Atlas is not configured.");
	if (isDelete) await db.collection("categories").deleteOne({ slug: category.slug });
	else await db.collection("categories").updateOne({ slug: category.slug }, {
		$set: {
			slug: category.slug,
			name: category.name,
			blurb: category.blurb ?? "",
			updatedAt: /* @__PURE__ */ new Date()
		},
		$setOnInsert: { createdAt: /* @__PURE__ */ new Date() }
	}, { upsert: true });
}
export { authenticateAdmin, clearAdminSessionCookie, getAdminSessionFromCookie, mongoDeleteGallery, mongoDeletePartner, mongoDeleteProduct, mongoDeleteTestimonial, mongoGetCategories, mongoGetGallery, mongoGetPartners, mongoGetProducts, mongoGetTestimonials, mongoSaveCategory, mongoSaveGallery, mongoSavePartner, mongoSaveProduct, mongoSaveQuoteRequest, mongoSaveTestimonial };
