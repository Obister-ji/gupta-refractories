import { createClient } from "@supabase/supabase-js";
import { allProducts, type Product } from "@/data/products";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

// Only initialize Supabase client if credentials are provided
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// Dynamic fetch helper that falls back to static product data if Supabase is not connected
export async function getSupabaseProducts(): Promise<Product[]> {
  if (!supabase) {
    // Read from localStorage to see if there are local overrides from admin panel
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_products");
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {
          console.error("Failed to parse local products", e);
        }
      }
    }
    return allProducts;
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;
    if (data && data.length > 0) {
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        slug: item.slug,
        categorySlug: item.category_slug,
        categoryName: item.category_name,
        brand: item.brand,
        price: item.price,
        unit: item.unit,
        image: item.image_url || "/assets/logo.jpg",
        badge: item.badge,
        color: item.color,
        size: item.size,
        finish: item.finish,
        description: item.description,
      }));
    }
  } catch (err) {
    console.error("Error loading products from Supabase, falling back:", err);
  }

  return allProducts;
}

export async function saveQuoteRequest(quote: {
  name: string;
  phone: string;
  email: string;
  delivery_location: string;
  notes: string;
  cart_items: any[];
}) {
  if (!supabase) {
    console.log("Mock Saving quote request locally:", quote);
    if (typeof window !== "undefined") {
      const existing = JSON.parse(localStorage.getItem("gupta_quotes") || "[]");
      existing.push({ ...quote, id: crypto.randomUUID(), created_at: new Date().toISOString() });
      localStorage.setItem("gupta_quotes", JSON.stringify(existing));
    }
    return { error: null };
  }

  const { data, error } = await supabase.from("quotes").insert([
    {
      name: quote.name,
      phone: quote.phone,
      email: quote.email,
      delivery_location: quote.delivery_location,
      notes: quote.notes,
      cart_items: quote.cart_items,
    }
  ]);

  return { data, error };
}

// Testimonials Helper
import { testimonials as defaultTestimonials, type Testimonial } from "@/data/testimonials";

export async function getSupabaseTestimonials(): Promise<Testimonial[]> {
  if (!supabase) {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_testimonials");
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {
          console.error("Failed to parse local testimonials", e);
        }
      }
    }
    return defaultTestimonials;
  }

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;
    if (data && data.length > 0) {
      return data.map((item: any) => ({
        id: item.id,
        quote: item.quote,
        name: item.name,
        role: item.role,
      }));
    }
  } catch (err) {
    console.error("Error loading testimonials from Supabase, falling back:", err);
  }

  return defaultTestimonials;
}

// Gallery Helper
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import showroom from "@/assets/hero-showroom.jpg";
import tiles from "@/assets/prod-tiles.jpg";
import stone from "@/assets/prod-stone.jpg";
import sanitary from "@/assets/prod-sanitary.jpg";

export interface GalleryShot {
  id?: string;
  src: string;
  alt: string;
}

const defaultShots: GalleryShot[] = [
  { src: g1, alt: "Warehouse aisle stocked with tiles and stone slabs" },
  { src: showroom, alt: "Showroom display of large-format slabs" },
  { src: g2, alt: "Completed institutional facade clad in tile and granite" },
  { src: tiles, alt: "Installed marble-look porcelain flooring" },
  { src: stone, alt: "Kota stone and granite slab detail" },
  { src: sanitary, alt: "Italian collection sanitaryware installation" },
];

export async function getSupabaseGallery(): Promise<GalleryShot[]> {
  if (!supabase) {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_gallery");
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {
          console.error("Failed to parse local gallery", e);
        }
      }
    }
    return defaultShots;
  }

  try {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;
    if (data && data.length > 0) {
      return data.map((item: any) => ({
        id: item.id,
        src: item.image_url,
        alt: item.alt_text,
      }));
    }
  } catch (err) {
    console.error("Error loading gallery from Supabase, falling back:", err);
  }

  return defaultShots;
}

// Partners / Dealerships Helper
export interface Partner {
  id?: string;
  name: string;
  logoUrl: string;
}

const defaultPartners: Partner[] = [
  { name: "AGL Tiles", logoUrl: "" },
  { name: "Hindware", logoUrl: "" },
  { name: "Sona", logoUrl: "" },
  { name: "Asian Paints", logoUrl: "" },
  { name: "JK Cement", logoUrl: "" },
  { name: "Ramco (Hicem/Hilux)", logoUrl: "" },
];

export async function getSupabasePartners(): Promise<Partner[]> {
  if (!supabase) {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_partners");
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {
          console.error("Failed to parse local partners", e);
        }
      }
    }
    return defaultPartners;
  }

  try {
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;
    if (data && data.length > 0) {
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        logoUrl: item.logo_url || "",
      }));
    }
  } catch (err) {
    console.error("Error loading partners from Supabase, falling back:", err);
  }

  return defaultPartners;
}

export interface DbCategory {
  slug: string;
  name: string;
  blurb?: string;
}

const defaultDbCategories: DbCategory[] = [
  { slug: "tiles", name: "Tiles", blurb: "Large-format porcelain and vitrified surfaces, specified for homes and institutions alike." },
  { slug: "sanitaryware", name: "Sanitaryware & CP Fittings", blurb: "Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use." },
  { slug: "refractories", name: "Refractories", blurb: "The craft we began with — linings and shapes engineered to hold their form at temperature." },
  { slug: "water-tanks", name: "Water Tanks", blurb: "UV-stabilised storage in every capacity, delivered across Bundelkhand." },
  { slug: "boards", name: "Hilux & Hicem Boards", blurb: "Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions." },
  { slug: "ac-sheets", name: "AC Sheets", blurb: "Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure." },
  { slug: "stone", name: "Kota Stone & Granite", blurb: "Hand-selected slabs, cut and finished for flooring, staircases and elevations." },
  { slug: "pipes", name: "SWG & CI Pipes", blurb: "Sanitary and cast iron pipework sized for institutional and municipal projects." },
  { slug: "paints", name: "Paints", blurb: "The full interior and exterior range, with shade guidance from our Jhansi counter." },
  { slug: "cement", name: "Cement & Putty", blurb: "White cement, wall putty and grey cement stocked in depth, ready for site schedules." },
];

export async function getSupabaseCategories(): Promise<DbCategory[]> {
  if (!supabase) {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_categories");
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {
          console.error("Failed to parse local categories", e);
        }
      }
    }
    return defaultDbCategories;
  }

  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.warn("Categories table query failed, might not exist yet. Falling back.", error);
      throw error;
    }
    if (data && data.length > 0) {
      return data.map((item: any) => ({
        slug: item.slug,
        name: item.name,
        blurb: item.blurb,
      }));
    }
  } catch (err) {
    console.error("Error loading categories from Supabase, falling back:", err);
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_categories");
      if (local) {
        try {
          return JSON.parse(local);
        } catch (e) {}
      }
    }
  }

  return defaultDbCategories;
}

export async function saveSupabaseCategory(category: DbCategory, isDelete = false): Promise<void> {
  if (!supabase) {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_categories");
      let list = local ? JSON.parse(local) : [...defaultDbCategories];
      if (isDelete) {
        list = list.filter((c: any) => c.slug !== category.slug);
      } else {
        const idx = list.findIndex((c: any) => c.slug === category.slug);
        if (idx > -1) {
          list[idx] = category;
        } else {
          list.push(category);
        }
      }
      localStorage.setItem("gupta_categories", JSON.stringify(list));
    }
    return;
  }

  try {
    if (isDelete) {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("slug", category.slug);
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from("categories")
        .upsert({
          slug: category.slug,
          name: category.name,
          blurb: category.blurb || "",
        });
      if (error) throw error;
    }
  } catch (err) {
    console.error("Error saving category to Supabase, falling back to local:", err);
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("gupta_categories");
      let list = local ? JSON.parse(local) : [...defaultDbCategories];
      if (isDelete) {
        list = list.filter((c: any) => c.slug !== category.slug);
      } else {
        const idx = list.findIndex((c: any) => c.slug === category.slug);
        if (idx > -1) {
          list[idx] = category;
        } else {
          list.push(category);
        }
      }
      localStorage.setItem("gupta_categories", JSON.stringify(list));
    }
  }
}

export interface CategoryWithProducts {
  slug: string;
  name: string;
  blurb: string;
  items: Product[];
}

export async function getDynamicCategoriesWithProducts(): Promise<CategoryWithProducts[]> {
  const [dbCategories, dbProducts] = await Promise.all([
    getSupabaseCategories(),
    getSupabaseProducts(),
  ]);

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



