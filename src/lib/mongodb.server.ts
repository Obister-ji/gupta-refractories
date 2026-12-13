import "@tanstack/react-start/server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Binary, MongoClient, ObjectId, type Db } from "mongodb";
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";
import type { Product, ProductBadge } from "@/data/products";
import { testimonials as defaultTestimonials, type Testimonial } from "@/data/testimonials";
import type {
  AdminSessionStatus,
  DbCategory,
  GalleryShot,
  Partner,
  ProductSaveInput,
  QuoteRequestInput,
} from "./types";

let envLoaded = false;

function loadServerEnvOnce(): void {
  if (envLoaded) return;
  envLoaded = true;

  const files = [".env", ".env.local"];
  const fileValues: Record<string, string> = {};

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
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        fileValues[key] = value;
      }
    } catch {
      // Ignore unreadable env files in serverless bundles
    }
  }

  for (const [key, value] of Object.entries(fileValues)) {
    if (process.env[key] === undefined || process.env[key] === "") {
      process.env[key] = value;
    }
  }
}

const DEFAULT_DB_NAME = "gupta_refractories";
const ADMIN_COOKIE_NAME = "gr_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

export const defaultDbCategories: DbCategory[] = [
  {
    slug: "tiles",
    name: "Tiles",
    blurb: "Large-format porcelain and vitrified surfaces, specified for homes and institutions alike.",
  },
  {
    slug: "sanitaryware",
    name: "Sanitaryware & CP Fittings",
    blurb: "Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use.",
  },
  {
    slug: "refractories",
    name: "Refractories",
    blurb: "The craft we began with — linings and shapes engineered to hold their form at temperature.",
  },
  {
    slug: "water-tanks",
    name: "Water Tanks",
    blurb: "UV-stabilised storage in every capacity, delivered across Bundelkhand.",
  },
  {
    slug: "boards",
    name: "Hilux & Hicem Boards",
    blurb: "Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions.",
  },
  {
    slug: "ac-sheets",
    name: "AC Sheets",
    blurb: "Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure.",
  },
  {
    slug: "stone",
    name: "Kota Stone & Granite",
    blurb: "Hand-selected slabs, cut and finished for flooring, staircases and elevations.",
  },
  {
    slug: "pipes",
    name: "SWG & CI Pipes",
    blurb: "Sanitary and cast iron pipework sized for institutional and municipal projects.",
  },
  {
    slug: "paints",
    name: "Paints",
    blurb: "The full interior and exterior range, with shade guidance from our Jhansi counter.",
  },
  {
    slug: "cement",
    name: "Cement & Putty",
    blurb: "White cement, wall putty and grey cement stocked in depth, ready for site schedules.",
  },
];

const defaultPartnersSeed: Array<{ name: string; logoUrl: string }> = [
  { name: "AGL Tiles", logoUrl: "" },
  { name: "Hindware", logoUrl: "" },
  { name: "Sona", logoUrl: "" },
  { name: "Asian Paints", logoUrl: "" },
  { name: "JK Cement", logoUrl: "" },
  { name: "Ramco (Hicem/Hilux)", logoUrl: "" },
];

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient> | undefined;
  _mongoInitPromise?: Promise<void> | undefined;
};

export function isMongoConfigured(): boolean {
  loadServerEnvOnce();
  return Boolean(process.env["MONGODB_URI"]?.trim());
}

function resolveDbName(uri: string): string {
  const explicit = process.env["MONGODB_DB_NAME"]?.trim();
  if (explicit) return explicit;
  try {
    const normalized = uri.replace(/^mongodb(\+srv)?:\/\//, "http://");
    const parsed = new URL(normalized);
    const pathName = parsed.pathname.replace(/^\/+/, "").split("/")[0];
    if (pathName) return pathName;
  } catch {
    // Fall back to default DB name when URI has custom format
  }
  return DEFAULT_DB_NAME;
}

async function ensureIndexesAndSeed(db: Db): Promise<void> {
  if (!globalForMongo._mongoInitPromise) {
    globalForMongo._mongoInitPromise = (async () => {
      await Promise.all([
        db.collection("categories").createIndex({ slug: 1 }, { unique: true }),
        db.collection("products").createIndex({ slug: 1 }, { unique: true }),
        db.collection("products").createIndex({ categorySlug: 1 }),
        db.collection("admins").createIndex({ username: 1 }, { unique: true }),
      ]);

      const meta = db.collection<{ _id: string; seededAt: Date }>("_meta");
      const alreadySeeded = await meta.findOne({ _id: "initial_seed_v1" });
      if (!alreadySeeded) {
        const now = new Date();
        if ((await db.collection("categories").countDocuments()) === 0) {
          await db.collection("categories").insertMany(
            defaultDbCategories.map((c, idx) => ({
              ...c,
              createdAt: new Date(now.getTime() + idx),
            })),
          );
        }
        if ((await db.collection("testimonials").countDocuments()) === 0) {
          await db.collection("testimonials").insertMany(
            defaultTestimonials.map((t, idx) => ({
              ...t,
              createdAt: new Date(now.getTime() + idx),
            })),
          );
        }
        if ((await db.collection("partners").countDocuments()) === 0) {
          await db.collection("partners").insertMany(
            defaultPartnersSeed.map((p, idx) => ({
              ...p,
              createdAt: new Date(now.getTime() + idx),
            })),
          );
        }
        await meta.updateOne(
          { _id: "initial_seed_v1" },
          { $setOnInsert: { _id: "initial_seed_v1", seededAt: now } },
          { upsert: true },
        );
      }
    })().catch((err) => {
      globalForMongo._mongoInitPromise = undefined;
      throw err;
    });
  }
  await globalForMongo._mongoInitPromise;
}

export async function getMongoDb(): Promise<Db | null> {
  loadServerEnvOnce();
  const uri = process.env["MONGODB_URI"]?.trim();
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, { maxPoolSize: 10 });
    globalForMongo._mongoClientPromise = client.connect().catch((err) => {
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }

  const client = await globalForMongo._mongoClientPromise;
  const db = client.db(resolveDbName(uri));
  await ensureIndexesAndSeed(db);
  return db;
}

function getSessionSecret(): string {
  loadServerEnvOnce();
  return (
    process.env["ADMIN_SESSION_SECRET"]?.trim() ||
    process.env["ADMIN_PASSWORD"]?.trim() ||
    process.env["MONGODB_URI"]?.trim() ||
    "gupta-refractories-dev-session-secret"
  );
}

function signToken(payload: { u: string; exp: number }): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyToken(token: string | undefined): { u: string; exp: number } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      u?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.u !== "string" || typeof parsed.exp !== "number") return null;
    if (parsed.exp <= Date.now()) return null;
    return { u: parsed.u, exp: parsed.exp };
  } catch {
    return null;
  }
}

function verifyScryptHash(password: string, storedHash: string): boolean {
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

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export function getAdminSessionFromCookie(): AdminSessionStatus {
  const configured = isMongoConfigured();
  const payload = verifyToken(getCookie(ADMIN_COOKIE_NAME));
  if (!payload) {
    return { authenticated: false, configured };
  }
  return { authenticated: true, configured, username: payload.u };
}

export function requireAdminSession(): { username: string } {
  const session = getAdminSessionFromCookie();
  if (!session.authenticated || !session.username) {
    throw new Error("Unauthorized: admin session required.");
  }
  return { username: session.username };
}

export async function authenticateAdmin(
  usernameInput: string,
  passwordInput: string,
): Promise<{ ok: boolean; error?: string }> {
  loadServerEnvOnce();
  const username = usernameInput.trim();
  const password = passwordInput;
  if (!username || !password) {
    return { ok: false, error: "Username and password are required." };
  }

  let matched = false;
  let hasConfiguredAuth = false;

  const db = await getMongoDb();
  if (db) {
    const adminDoc = await db
      .collection<{ username: string; email?: string; passwordHash: string }>("admins")
      .findOne({
        $or: [
          { username: username.toLowerCase() },
          { email: username.toLowerCase() },
        ],
      });
    if (adminDoc) {
      hasConfiguredAuth = true;
      matched = verifyScryptHash(password, adminDoc.passwordHash);
    }
  }

  const envPassword = process.env["ADMIN_PASSWORD"]?.trim();
  const envUsername = (
    process.env["ADMIN_USERNAME"]?.trim() ||
    process.env["ADMIN_EMAIL"]?.trim() ||
    "admin"
  ).toLowerCase();

  if (envPassword) {
    hasConfiguredAuth = true;
    if (
      !matched &&
      username.toLowerCase() === envUsername &&
      safeEqualStrings(password, envPassword)
    ) {
      matched = true;
    }
  }

  if (!hasConfiguredAuth) {
    return {
      ok: false,
      error: "Admin credentials are not configured. Set ADMIN_USERNAME and ADMIN_PASSWORD in your environment variables.",
    };
  }

  if (!matched) {
    return { ok: false, error: "Invalid credentials." };
  }

  const token = signToken({ u: username, exp: Date.now() + SESSION_TTL_MS });
  setCookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env["NODE_ENV"] === "production",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });

  return { ok: true };
}

export function clearAdminSessionCookie(): void {
  deleteCookie(ADMIN_COOKIE_NAME, { path: "/" });
}

interface ProductDoc {
  _id: ObjectId;
  name: string;
  slug: string;
  categorySlug?: string;
  category_slug?: string;
  categoryName?: string;
  category_name?: string;
  brand: string;
  price?: number | null;
  unit?: string | null;
  image?: string | null;
  image_url?: string | null;
  badge?: ProductBadge | null;
  color?: string | null;
  size?: string | null;
  finish?: string | null;
  description?: string | null;
  _deleted?: boolean;
  createdAt?: Date;
}

function mapProductDoc(doc: ProductDoc): Product & { id: string } {
  const result: Product & { id: string } = {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    categorySlug: doc.categorySlug ?? doc.category_slug ?? "tiles",
    categoryName: doc.categoryName ?? doc.category_name ?? "Tiles",
    brand: doc.brand,
    image: doc.image ?? doc.image_url ?? "/logo.jpg",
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

export async function mongoGetProducts(): Promise<{
  configured: boolean;
  items: Product[] | null;
  deletedSlugs: string[];
}> {
  const db = await getMongoDb();
  if (!db) return { configured: false, items: null, deletedSlugs: [] };

  const docs = await db
    .collection<ProductDoc>("products")
    .find({})
    .sort({ createdAt: 1, _id: 1 })
    .toArray();

  const deletedSlugs: string[] = [];
  const items: Product[] = [];
  for (const doc of docs) {
    if (doc._deleted) {
      deletedSlugs.push(doc.slug);
    } else {
      items.push(mapProductDoc(doc));
    }
  }

  return { configured: true, items, deletedSlugs };
}

export async function mongoSaveProduct(input: ProductSaveInput): Promise<void> {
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
    updatedAt: new Date(),
  };

  await db.collection("products").updateOne(
    { slug: targetSlug },
    {
      $set: doc,
      $unset: { _deleted: "" },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true },
  );
}

export async function mongoDeleteProduct(slug: string, isDefaultSlug = false): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");
  if (isDefaultSlug) {
    await db.collection("products").updateOne(
      { slug },
      {
        $set: { slug, _deleted: true, updatedAt: new Date() },
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true },
    );
  } else {
    await db.collection("products").deleteOne({ slug });
  }
}

export async function mongoSaveQuoteRequest(
  quote: QuoteRequestInput,
): Promise<{ configured: boolean }> {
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
    createdAt: new Date(),
  });
  return { configured: true };
}

interface TestimonialDoc {
  _id: ObjectId;
  quote: string;
  name: string;
  role: string;
}

export async function mongoGetTestimonials(): Promise<{
  configured: boolean;
  items: Testimonial[] | null;
}> {
  const db = await getMongoDb();
  if (!db) return { configured: false, items: null };

  const docs = await db
    .collection<TestimonialDoc>("testimonials")
    .find({})
    .sort({ createdAt: 1, _id: 1 })
    .toArray();

  return {
    configured: true,
    items: docs.map((d) => ({
      id: d._id.toString(),
      quote: d.quote,
      name: d.name,
      role: d.role,
    })),
  };
}

export async function mongoSaveTestimonial(input: {
  id?: string;
  quote: string;
  name: string;
  role: string;
}): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");

  if (input.id && ObjectId.isValid(input.id)) {
    await db.collection("testimonials").updateOne(
      { _id: new ObjectId(input.id) },
      {
        $set: {
          quote: input.quote,
          name: input.name,
          role: input.role,
          updatedAt: new Date(),
        },
      },
    );
  } else {
    await db.collection("testimonials").insertOne({
      quote: input.quote,
      name: input.name,
      role: input.role,
      createdAt: new Date(),
    });
  }
}

export async function mongoDeleteTestimonial(id: string): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");
  if (ObjectId.isValid(id)) {
    await db.collection("testimonials").deleteOne({ _id: new ObjectId(id) });
  }
}

interface GalleryDoc {
  _id: ObjectId;
  defaultId?: string;
  _deleted?: boolean;
  src?: string;
  alt?: string;
  image_url?: string;
  alt_text?: string;
}

export async function mongoGetGallery(): Promise<{
  configured: boolean;
  items: GalleryShot[] | null;
  deletedDefaultIds: string[];
}> {
  const db = await getMongoDb();
  if (!db) return { configured: false, items: null, deletedDefaultIds: [] };

  const docs = await db
    .collection<GalleryDoc>("gallery")
    .find({})
    .sort({ createdAt: 1, _id: 1 })
    .toArray();

  const deletedDefaultIds: string[] = [];
  const items: GalleryShot[] = [];
  for (const d of docs) {
    if (d._deleted && d.defaultId) {
      deletedDefaultIds.push(d.defaultId);
    } else if (!d._deleted) {
      items.push({
        id: d.defaultId ?? d._id.toString(),
        src: d.src ?? d.image_url ?? "",
        alt: d.alt ?? d.alt_text ?? "",
      });
    }
  }

  return { configured: true, items, deletedDefaultIds };
}

export async function mongoSaveGallery(input: {
  id?: string;
  src: string;
  alt: string;
}): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");

  if (input.id && input.id.startsWith("default-")) {
    await db.collection("gallery").updateOne(
      { defaultId: input.id },
      {
        $set: {
          defaultId: input.id,
          src: input.src,
          alt: input.alt,
          updatedAt: new Date(),
        },
        $unset: { _deleted: "" },
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true },
    );
  } else if (input.id && ObjectId.isValid(input.id)) {
    await db.collection("gallery").updateOne(
      { _id: new ObjectId(input.id) },
      {
        $set: {
          src: input.src,
          alt: input.alt,
          updatedAt: new Date(),
        },
      },
    );
  } else {
    await db.collection("gallery").insertOne({
      src: input.src,
      alt: input.alt,
      createdAt: new Date(),
    });
  }
}

export async function mongoDeleteGallery(id: string): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");
  if (id.startsWith("default-")) {
    await db.collection("gallery").updateOne(
      { defaultId: id },
      {
        $set: { defaultId: id, _deleted: true, updatedAt: new Date() },
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true },
    );
  } else if (ObjectId.isValid(id)) {
    await db.collection("gallery").deleteOne({ _id: new ObjectId(id) });
  }
}

interface PartnerDoc {
  _id: ObjectId;
  name: string;
  logoUrl?: string;
  logo_url?: string;
}

export async function mongoGetPartners(): Promise<{
  configured: boolean;
  items: Partner[] | null;
}> {
  const db = await getMongoDb();
  if (!db) return { configured: false, items: null };

  const docs = await db
    .collection<PartnerDoc>("partners")
    .find({})
    .sort({ createdAt: 1, _id: 1 })
    .toArray();

  return {
    configured: true,
    items: docs.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      logoUrl: d.logoUrl ?? d.logo_url ?? "",
    })),
  };
}

export async function mongoSavePartner(input: {
  id?: string;
  name: string;
  logoUrl: string;
}): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");

  if (input.id && ObjectId.isValid(input.id)) {
    await db.collection("partners").updateOne(
      { _id: new ObjectId(input.id) },
      {
        $set: {
          name: input.name,
          logoUrl: input.logoUrl,
          updatedAt: new Date(),
        },
      },
    );
  } else {
    await db.collection("partners").insertOne({
      name: input.name,
      logoUrl: input.logoUrl,
      createdAt: new Date(),
    });
  }
}

export async function mongoDeletePartner(id: string): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");
  if (ObjectId.isValid(id)) {
    await db.collection("partners").deleteOne({ _id: new ObjectId(id) });
  }
}

interface CategoryDoc {
  _id: ObjectId;
  slug: string;
  name: string;
  blurb?: string;
}

export async function mongoGetCategories(): Promise<{
  configured: boolean;
  items: DbCategory[] | null;
}> {
  const db = await getMongoDb();
  if (!db) return { configured: false, items: null };

  const docs = await db
    .collection<CategoryDoc>("categories")
    .find({})
    .sort({ createdAt: 1, _id: 1 })
    .toArray();

  return {
    configured: true,
    items: docs.map((d) => {
      const cat: DbCategory = {
        slug: d.slug,
        name: d.name,
      };
      if (d.blurb !== undefined) cat.blurb = d.blurb;
      return cat;
    }),
  };
}

export async function mongoSaveCategory(category: DbCategory, isDelete = false): Promise<void> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");

  if (isDelete) {
    await db.collection("categories").deleteOne({ slug: category.slug });
  } else {
    await db.collection("categories").updateOne(
      { slug: category.slug },
      {
        $set: {
          slug: category.slug,
          name: category.name,
          blurb: category.blurb ?? "",
          updatedAt: new Date(),
        },
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true },
    );
  }
}


// ---------------------------------------------------------------------------
// Images (uploaded from the admin panel, stored in MongoDB, served at /img/:id)
// ---------------------------------------------------------------------------

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

export async function mongoSaveImage(dataUrl: string): Promise<{ id: string }> {
  requireAdminSession();
  const db = await getMongoDb();
  if (!db) throw new Error("MongoDB Atlas is not configured.");

  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match || !match[1] || !match[2]) {
    throw new Error("Unsupported image. Please upload a JPG, PNG or WebP file.");
  }
  const buf = Buffer.from(match[2], "base64");
  if (buf.length > MAX_IMAGE_BYTES) {
    throw new Error("Image is too large (max 3 MB after compression).");
  }

  const res = await db.collection("images").insertOne({
    contentType: match[1],
    data: new Binary(buf),
    size: buf.length,
    createdAt: new Date(),
  });
  return { id: res.insertedId.toString() };
}

export async function mongoGetImage(
  id: string,
): Promise<{ contentType: string; data: Buffer } | null> {
  if (!ObjectId.isValid(id)) return null;
  const db = await getMongoDb();
  if (!db) return null;
  const doc = await db
    .collection<{ contentType: string; data: Binary }>("images")
    .findOne({ _id: new ObjectId(id) });
  if (!doc) return null;
  return { contentType: doc.contentType, data: Buffer.from(doc.data.buffer) };
}
