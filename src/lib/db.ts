import { createServerFn } from "@tanstack/react-start";
import { allProducts, collections, type Category, type Product } from "@/data/products";
import { testimonials as defaultTestimonials, type Testimonial } from "@/data/testimonials";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import showroom from "@/assets/hero-showroom.jpg";
import tiles from "@/assets/prod-tiles.jpg";
import stone from "@/assets/prod-stone.jpg";
import sanitary from "@/assets/prod-sanitary.jpg";
import type {
  AdminSessionStatus,
  CategoryWithProducts,
  DbCategory,
  GalleryShot,
  Partner,
  ProductSaveInput,
  QuoteRequestInput,
} from "./types";

export type {
  AdminSessionStatus,
  CategoryWithProducts,
  DbCategory,
  GalleryShot,
  Partner,
  ProductSaveInput,
  QuoteRequestInput,
};

const defaultShots: GalleryShot[] = [
  { id: "default-0", src: g1, alt: "Warehouse aisle stocked with tiles and stone slabs" },
  { id: "default-1", src: showroom, alt: "Showroom display of large-format slabs" },
  { id: "default-2", src: g2, alt: "Completed institutional facade clad in tile and granite" },
  { id: "default-3", src: tiles, alt: "Installed marble-look porcelain flooring" },
  { id: "default-4", src: stone, alt: "Kota stone and granite slab detail" },
  { id: "default-5", src: sanitary, alt: "Italian collection sanitaryware installation" },
];

const defaultPartners: Partner[] = [
  { name: "AGL Tiles", logoUrl: "" },
  { name: "Hindware", logoUrl: "" },
  { name: "Sona", logoUrl: "" },
  { name: "Asian Paints", logoUrl: "" },
  { name: "JK Cement", logoUrl: "" },
  { name: "Ramco (Hicem/Hilux)", logoUrl: "" },
];

const defaultDbCategories: DbCategory[] = [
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

function readLocalJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch (err) {
    console.error(`Failed to parse localStorage key "${key}"`, err);
    return null;
  }
}

// ==============================================================================
// Server Functions (executed only on the server; talk to MongoDB Atlas)
// ==============================================================================

const fetchProductsServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { mongoGetProducts } = await import("@/lib/mongodb.server");
  return mongoGetProducts();
});

const fetchCategoriesServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { mongoGetCategories } = await import("@/lib/mongodb.server");
  return mongoGetCategories();
});

const fetchTestimonialsServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { mongoGetTestimonials } = await import("@/lib/mongodb.server");
  return mongoGetTestimonials();
});

const fetchGalleryServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { mongoGetGallery } = await import("@/lib/mongodb.server");
  return mongoGetGallery();
});

const fetchPartnersServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { mongoGetPartners } = await import("@/lib/mongodb.server");
  return mongoGetPartners();
});

const submitQuoteServerFn = createServerFn({ method: "POST" })
  .validator((data: QuoteRequestInput) => data)
  .handler(async ({ data }) => {
    const { mongoSaveQuoteRequest } = await import("@/lib/mongodb.server");
    return mongoSaveQuoteRequest(data);
  });

const uploadImageServerFn = createServerFn({ method: "POST" })
  .validator((data: { dataUrl: string }) => data)
  .handler(async ({ data }) => {
    const { mongoSaveImage } = await import("@/lib/mongodb.server");
    return mongoSaveImage(data.dataUrl);
  });

const getAdminSessionServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getAdminSessionFromCookie } = await import("@/lib/mongodb.server");
  return getAdminSessionFromCookie();
});

const loginAdminServerFn = createServerFn({ method: "POST" })
  .validator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    const { authenticateAdmin } = await import("@/lib/mongodb.server");
    return authenticateAdmin(data.username, data.password);
  });

const logoutAdminServerFn = createServerFn({ method: "POST" }).handler(async () => {
  const { clearAdminSessionCookie } = await import("@/lib/mongodb.server");
  clearAdminSessionCookie();
  return { ok: true };
});

const saveProductServerFn = createServerFn({ method: "POST" })
  .validator((data: ProductSaveInput) => data)
  .handler(async ({ data }) => {
    const { mongoSaveProduct } = await import("@/lib/mongodb.server");
    await mongoSaveProduct(data);
    return { ok: true };
  });

const deleteProductServerFn = createServerFn({ method: "POST" })
  .validator((data: { slug: string; isDefaultSlug?: boolean }) => data)
  .handler(async ({ data }) => {
    const { mongoDeleteProduct } = await import("@/lib/mongodb.server");
    await mongoDeleteProduct(data.slug, data.isDefaultSlug ?? false);
    return { ok: true };
  });

const saveCategoryServerFn = createServerFn({ method: "POST" })
  .validator((data: { category: DbCategory; isDelete?: boolean }) => data)
  .handler(async ({ data }) => {
    const { mongoSaveCategory } = await import("@/lib/mongodb.server");
    await mongoSaveCategory(data.category, data.isDelete ?? false);
    return { ok: true };
  });

const saveTestimonialServerFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; quote: string; name: string; role: string }) => data)
  .handler(async ({ data }) => {
    const { mongoSaveTestimonial } = await import("@/lib/mongodb.server");
    await mongoSaveTestimonial(data);
    return { ok: true };
  });

const deleteTestimonialServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const { mongoDeleteTestimonial } = await import("@/lib/mongodb.server");
    await mongoDeleteTestimonial(data.id);
    return { ok: true };
  });

const saveGalleryServerFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; src: string; alt: string }) => data)
  .handler(async ({ data }) => {
    const { mongoSaveGallery } = await import("@/lib/mongodb.server");
    await mongoSaveGallery(data);
    return { ok: true };
  });

const deleteGalleryServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const { mongoDeleteGallery } = await import("@/lib/mongodb.server");
    await mongoDeleteGallery(data.id);
    return { ok: true };
  });

const savePartnerServerFn = createServerFn({ method: "POST" })
  .validator((data: { id?: string; name: string; logoUrl: string }) => data)
  .handler(async ({ data }) => {
    const { mongoSavePartner } = await import("@/lib/mongodb.server");
    await mongoSavePartner(data);
    return { ok: true };
  });

const deletePartnerServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const { mongoDeletePartner } = await import("@/lib/mongodb.server");
    await mongoDeletePartner(data.id);
    return { ok: true };
  });

// ==============================================================================
// Client / Isomorphic Data Accessors (with static/localStorage fallback)
// ==============================================================================

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetchProductsServerFn();
    if (res.configured) {
      const deletedSet = new Set(res.deletedSlugs ?? []);
      const dbBySlug = new Map((res.items ?? []).map((p) => [p.slug, p]));
      const merged: Product[] = [];

      for (const base of allProducts) {
        if (deletedSet.has(base.slug)) {
          dbBySlug.delete(base.slug);
          continue;
        }
        const override = dbBySlug.get(base.slug);
        if (override) {
          merged.push(override);
          dbBySlug.delete(base.slug);
        } else {
          merged.push(base);
        }
      }

      for (const added of dbBySlug.values()) {
        merged.push(added);
      }

      return merged;
    }
  } catch (err) {
    console.error("Error loading products from MongoDB, falling back:", err);
  }

  return readLocalJson<Product[]>("gupta_products") ?? allProducts;
}

export async function saveQuoteRequest(
  quote: QuoteRequestInput,
): Promise<{ error: Error | null }> {
  try {
    const res = await submitQuoteServerFn({ data: quote });
    if (!res.configured && typeof window !== "undefined") {
      const existing = readLocalJson<Array<Record<string, unknown>>>("gupta_quotes") ?? [];
      existing.push({
        ...quote,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
      });
      localStorage.setItem("gupta_quotes", JSON.stringify(existing));
    }
    return { error: null };
  } catch (err) {
    return { error: err instanceof Error ? err : new Error("Failed to save quote request") };
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetchTestimonialsServerFn();
    if (res.configured) {
      if (res.items && res.items.length > 0) {
        return res.items;
      }
      return defaultTestimonials;
    }
  } catch (err) {
    console.error("Error loading testimonials from MongoDB, falling back:", err);
  }

  return readLocalJson<Testimonial[]>("gupta_testimonials") ?? defaultTestimonials;
}

export async function getGallery(): Promise<GalleryShot[]> {
  try {
    const res = await fetchGalleryServerFn();
    if (res.configured) {
      const deletedSet = new Set(res.deletedDefaultIds ?? []);
      const dbById = new Map(
        (res.items ?? []).filter((g): g is GalleryShot & { id: string } => Boolean(g.id)).map((g) => [g.id, g]),
      );
      const merged: GalleryShot[] = [];

      for (const base of defaultShots) {
        if (base.id && deletedSet.has(base.id)) {
          dbById.delete(base.id);
          continue;
        }
        const override = base.id ? dbById.get(base.id) : undefined;
        if (override && base.id) {
          merged.push(override);
          dbById.delete(base.id);
        } else {
          merged.push(base);
        }
      }

      for (const added of dbById.values()) {
        merged.push(added);
      }

      return merged;
    }
  } catch (err) {
    console.error("Error loading gallery from MongoDB, falling back:", err);
  }

  return readLocalJson<GalleryShot[]>("gupta_gallery") ?? defaultShots;
}

export async function getPartners(): Promise<Partner[]> {
  try {
    const res = await fetchPartnersServerFn();
    if (res.configured) {
      if (res.items && res.items.length > 0) {
        return res.items;
      }
      return defaultPartners;
    }
  } catch (err) {
    console.error("Error loading partners from MongoDB, falling back:", err);
  }

  return readLocalJson<Partner[]>("gupta_partners") ?? defaultPartners;
}

export async function getCategories(): Promise<DbCategory[]> {
  try {
    const res = await fetchCategoriesServerFn();
    if (res.configured) {
      if (res.items && res.items.length > 0) {
        return res.items;
      }
      return defaultDbCategories;
    }
  } catch (err) {
    console.error("Error loading categories from MongoDB, falling back:", err);
  }

  return readLocalJson<DbCategory[]>("gupta_categories") ?? defaultDbCategories;
}

export async function saveCategory(category: DbCategory, isDelete = false): Promise<void> {
  await saveCategoryServerFn({ data: { category, isDelete } });
}

export async function getDynamicCategoriesWithProducts(): Promise<CategoryWithProducts[]> {
  const [dbCategories, dbProducts] = await Promise.all([getCategories(), getProducts()]);

  return dbCategories.map((c) => {
    const items = dbProducts.filter((p) => p.categorySlug === c.slug);
    return {
      slug: c.slug,
      name: c.name,
      blurb: c.blurb || "",
      items,
    };
  });
}

/** Trending / New rows, built from the live (admin-edited) products by badge. */
export async function getDynamicCollections(): Promise<Category[]> {
  const dbProducts = await getProducts();
  return collections.map((c) => ({
    ...c,
    items: dbProducts.filter((p) => p.badge === c.slug),
  }));
}

// ==============================================================================
// Admin Session & Mutation Helpers
// ==============================================================================

export async function getAdminSession(): Promise<AdminSessionStatus> {
  return getAdminSessionServerFn();
}

export async function loginAdmin(
  username: string,
  password: string,
): Promise<{ ok: boolean; error?: string }> {
  return loginAdminServerFn({ data: { username, password } });
}

export async function logoutAdmin(): Promise<void> {
  await logoutAdminServerFn();
}

export async function saveProduct(input: ProductSaveInput): Promise<void> {
  await saveProductServerFn({ data: input });
}

export async function deleteProduct(slug: string): Promise<void> {
  const isDefaultSlug = allProducts.some((p) => p.slug === slug);
  await deleteProductServerFn({ data: { slug, isDefaultSlug } });
}

export async function saveTestimonial(input: {
  id?: string;
  quote: string;
  name: string;
  role: string;
}): Promise<void> {
  await saveTestimonialServerFn({ data: input });
}

export async function deleteTestimonial(id: string): Promise<void> {
  await deleteTestimonialServerFn({ data: { id } });
}

export async function saveGalleryItem(input: {
  id?: string;
  src: string;
  alt: string;
}): Promise<void> {
  await saveGalleryServerFn({ data: input });
}

export async function deleteGalleryItem(id: string): Promise<void> {
  await deleteGalleryServerFn({ data: { id } });
}

export async function savePartner(input: {
  id?: string;
  name: string;
  logoUrl: string;
}): Promise<void> {
  await savePartnerServerFn({ data: input });
}

export async function deletePartner(id: string): Promise<void> {
  await deletePartnerServerFn({ data: { id } });
}

/** Uploads a (client-compressed) image data URL; resolves to a site-relative URL like /img/<id>. */
export async function uploadImage(dataUrl: string): Promise<string> {
  const { id } = await uploadImageServerFn({ data: { dataUrl } });
  return `/img/${id}`;
}
