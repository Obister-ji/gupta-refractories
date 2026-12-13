import { useState, useEffect, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import {
  getProducts,
  getTestimonials,
  getGallery,
  getPartners,
  getCategories,
  saveCategory,
  getAdminSession,
  loginAdmin,
  logoutAdmin,
  saveProduct,
  deleteProduct,
  saveTestimonial,
  deleteTestimonial,
  saveGalleryItem,
  deleteGalleryItem,
  savePartner,
  deletePartner,
  type GalleryShot,
  type Partner,
  type DbCategory,
} from "@/lib/db";
import { type Product, type ProductBadge } from "@/data/products";
import { type Testimonial } from "@/data/testimonials";
import { toast } from "sonner";
import { ImageUpload } from "@/components/admin-image-upload";
import { Trash2, Edit, Plus, LogOut, Lock, Image as ImageIcon, MessageSquare, ShoppingBag, X, Search, ShieldCheck, FolderOpen } from "lucide-react";

// Local admin/admin123 fallback login is disabled for now (insecure on a public site).
// Flip to true to re-enable it when MongoDB Atlas is not configured.
const ENABLE_FALLBACK_LOGIN = false;

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — Gupta Refractories" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mongoConfigured, setMongoConfigured] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"products" | "testimonials" | "gallery" | "partners" | "categories">("products");
  
  // Products filter
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Loading states
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [loadingPartners, setLoadingPartners] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Lists state
  const [products, setProducts] = useState<Product[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<Testimonial[]>([]);
  const [galleryList, setGalleryList] = useState<GalleryShot[]>([]);
  const [partnersList, setPartnersList] = useState<Partner[]>([]);
  const [categories, setCategories] = useState<DbCategory[]>([]);

  // Product Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [productFormData, setProductFormData] = useState({
    name: "",
    brand: "",
    price: "",
    unit: "per sq ft",
    badge: "" as ProductBadge | "",
    color: "White",
    size: "",
    finish: "Matt",
    description: "",
    categorySlug: "tiles",
    categoryName: "Tiles",
    image: "",
  });

  // Testimonial Form State
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [isTestimonialFormOpen, setIsTestimonialFormOpen] = useState(false);
  const [testimonialFormData, setTestimonialFormData] = useState({
    quote: "",
    name: "",
    role: "",
  });

  // Gallery Form State
  const [editingGallery, setEditingGallery] = useState<GalleryShot | null>(null);
  const [isGalleryFormOpen, setIsGalleryFormOpen] = useState(false);
  const [galleryFormData, setGalleryFormData] = useState({
    src: "",
    alt: "",
  });

  // Dealership / Partner Form State
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [isPartnerFormOpen, setIsPartnerFormOpen] = useState(false);
  const [partnerFormData, setPartnerFormData] = useState({
    name: "",
    logoUrl: "",
  });

  // Category Form State
  const [editingCategory, setEditingCategory] = useState<DbCategory | null>(null);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [categoryFormData, setCategoryFormData] = useState({
    name: "",
    slug: "",
    blurb: "",
  });

  // Check login state from server session cookie or local storage fallback
  useEffect(() => {
    let active = true;
    getAdminSession()
      .then((session) => {
        if (!active) return;
        setMongoConfigured(session.configured);
        if (session.authenticated) {
          setIsLoggedIn(true);
          return;
        }
        if (
          !session.configured &&
          ENABLE_FALLBACK_LOGIN &&
          typeof window !== "undefined" &&
          sessionStorage.getItem("admin_auth") === "true"
        ) {
          setIsLoggedIn(true);
        }
      })
      .catch((err) => {
        console.error("Failed to verify admin session", err);
      });
    return () => {
      active = false;
    };
  }, []);

  // Fetch data
  useEffect(() => {
    if (isLoggedIn) {
      loadProducts();
      loadTestimonials();
      loadGallery();
      loadPartners();
      loadCategories();
    }
  }, [isLoggedIn]);

  async function loadCategories() {
    setLoadingCategories(true);
    const data = await getCategories();
    setCategories(data);
    setLoadingCategories(false);
  }

  async function loadProducts() {
    setLoadingProducts(true);
    const data = await getProducts();
    setProducts(data);
    setLoadingProducts(false);
  }

  async function loadTestimonials() {
    setLoadingTestimonials(true);
    const data = await getTestimonials();
    setTestimonialsList(data);
    setLoadingTestimonials(false);
  }

  async function loadGallery() {
    setLoadingGallery(true);
    const data = await getGallery();
    setGalleryList(data);
    setLoadingGallery(false);
  }

  async function loadPartners() {
    setLoadingPartners(true);
    const data = await getPartners();
    setPartnersList(data);
    setLoadingPartners(false);
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginAdmin(username, password);
      if (res.ok) {
        setIsLoggedIn(true);
        toast.success("Logged in successfully");
        return;
      }
      if (!mongoConfigured && ENABLE_FALLBACK_LOGIN && username === "admin" && password === "admin123") {
        setIsLoggedIn(true);
        if (typeof window !== "undefined") {
          sessionStorage.setItem("admin_auth", "true");
        }
        toast.success("Logged in successfully (Fallback)");
        return;
      }
      toast.error(res.error || "Invalid credentials.");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to log in");
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch (err) {
      console.error("Failed to clear server session", err);
    }
    setIsLoggedIn(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("admin_auth");
    }
    toast.success("Logged out successfully");
  };

  // Product CRUD
  const openAddProductForm = () => {
    setEditingProduct(null);
    setProductFormData({
      name: "",
      brand: "",
      price: "",
      unit: "per sq ft",
      badge: "",
      color: "White",
      size: "",
      finish: "Matt",
      description: "",
      categorySlug: selectedCategorySlug !== "all" ? selectedCategorySlug : "tiles",
      categoryName: selectedCategorySlug !== "all" 
        ? (categories.find(c => c.slug === selectedCategorySlug)?.name || "Tiles") 
        : "Tiles",
      image: "",
    });
    setIsProductFormOpen(true);
  };

  const openEditProductForm = (p: Product) => {
    setEditingProduct(p);
    setProductFormData({
      name: p.name,
      brand: p.brand,
      price: p.price ? String(p.price) : "",
      unit: p.unit || "per sq ft",
      badge: p.badge || "",
      color: p.color || "White",
      size: p.size || "",
      finish: p.finish || "Matt",
      description: p.description || "",
      categorySlug: p.categorySlug,
      categoryName: p.categoryName,
      image: p.image || "",
    });
    setIsProductFormOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = editingProduct ? editingProduct.slug : productFormData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const matchedCategory = categories.find((c) => c.slug === productFormData.categorySlug);

    const productPayload = {
      name: productFormData.name,
      slug: slug,
      categorySlug: productFormData.categorySlug,
      categoryName: matchedCategory ? matchedCategory.name : "Tiles",
      brand: productFormData.brand,
      price: productFormData.price ? Number(productFormData.price) : null,
      unit: productFormData.unit,
      badge: productFormData.badge || null,
      color: productFormData.color,
      size: productFormData.size || null,
      finish: productFormData.finish,
      description: productFormData.description,
      image: productFormData.image || "/logo.jpg",
      ...(editingProduct ? { originalSlug: editingProduct.slug } : {}),
    };

    if (mongoConfigured) {
      try {
        await saveProduct(productPayload);
        toast.success(editingProduct ? "Product updated successfully" : "Product added successfully");
        setIsProductFormOpen(false);
        loadProducts();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to save product");
      }
    } else {
      const currentList = [...products];
      if (editingProduct) {
        const idx = currentList.findIndex((p) => p.slug === editingProduct.slug);
        if (idx > -1) {
          const existing = currentList[idx]!;
          currentList[idx] = {
            ...existing,
            name: productFormData.name,
            brand: productFormData.brand,
            unit: productFormData.unit,
            color: productFormData.color,
            finish: productFormData.finish,
            description: productFormData.description,
            categorySlug: productFormData.categorySlug,
            categoryName: matchedCategory ? matchedCategory.name : "Tiles",
            image: productFormData.image || "/logo.jpg",
            ...(productFormData.price ? { price: Number(productFormData.price) } : {}),
            ...(productFormData.badge ? { badge: productFormData.badge as ProductBadge } : {}),
            ...(productFormData.size ? { size: productFormData.size } : {}),
          };
        }
      } else {
        currentList.push({
          slug: slug,
          categorySlug: productFormData.categorySlug,
          categoryName: matchedCategory ? matchedCategory.name : "Tiles",
          name: productFormData.name,
          brand: productFormData.brand,
          unit: productFormData.unit,
          color: productFormData.color,
          finish: productFormData.finish,
          description: productFormData.description,
          image: productFormData.image || "/logo.jpg",
          ...(productFormData.price ? { price: Number(productFormData.price) } : {}),
          ...(productFormData.badge ? { badge: productFormData.badge as ProductBadge } : {}),
          ...(productFormData.size ? { size: productFormData.size } : {}),
        });
      }
      localStorage.setItem("gupta_products", JSON.stringify(currentList));
      setProducts(currentList);
      setIsProductFormOpen(false);
      toast.success("Product saved locally");
    }
  };

  const handleDeleteProduct = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    if (mongoConfigured) {
      try {
        await deleteProduct(slug);
        toast.success("Product deleted");
        loadProducts();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to delete product");
      }
    } else {
      const newList = products.filter((p) => p.slug !== slug);
      localStorage.setItem("gupta_products", JSON.stringify(newList));
      setProducts(newList);
      toast.success("Product deleted locally");
    }
  };

  // Testimonials CRUD
  const openAddTestimonialForm = () => {
    setEditingTestimonial(null);
    setTestimonialFormData({
      quote: "",
      name: "",
      role: "",
    });
    setIsTestimonialFormOpen(true);
  };

  const openEditTestimonialForm = (t: Testimonial, index: number) => {
    setEditingTestimonial({ ...t, id: (t as any).id || String(index) } as any);
    setTestimonialFormData({
      quote: t.quote,
      name: t.name,
      role: t.role,
    });
    setIsTestimonialFormOpen(true);
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      quote: testimonialFormData.quote,
      name: testimonialFormData.name,
      role: testimonialFormData.role,
    };

    if (mongoConfigured) {
      try {
        await saveTestimonial({
          ...(editingTestimonial?.id ? { id: editingTestimonial.id } : {}),
          ...payload,
        });
        toast.success(editingTestimonial ? "Testimonial updated" : "Testimonial added");
        setIsTestimonialFormOpen(false);
        loadTestimonials();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to save testimonial");
      }
    } else {
      const currentList = [...testimonialsList];
      if (editingTestimonial) {
        const idStr = editingTestimonial.id;
        const idx = Number(idStr);
        if (!isNaN(idx) && idx >= 0 && idx < currentList.length) {
          currentList[idx] = payload;
        } else {
          const findIdx = currentList.findIndex(t => t.name === editingTestimonial.name);
          if (findIdx > -1) currentList[findIdx] = payload;
        }
      } else {
        currentList.push(payload);
      }
      localStorage.setItem("gupta_testimonials", JSON.stringify(currentList));
      setTestimonialsList(currentList);
      setIsTestimonialFormOpen(false);
      toast.success("Testimonial saved locally");
    }
  };

  const handleDeleteTestimonial = async (t: Testimonial, index: number) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;

    if (mongoConfigured && t.id) {
      try {
        await deleteTestimonial(t.id);
        toast.success("Testimonial deleted");
        loadTestimonials();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to delete testimonial");
      }
    } else {
      const newList = testimonialsList.filter((_, idx) => idx !== index);
      localStorage.setItem("gupta_testimonials", JSON.stringify(newList));
      setTestimonialsList(newList);
      toast.success("Testimonial deleted locally");
    }
  };

  // Gallery CRUD
  const openAddGalleryForm = () => {
    setEditingGallery(null);
    setGalleryFormData({
      src: "",
      alt: "",
    });
    setIsGalleryFormOpen(true);
  };

  const openEditGalleryForm = (g: GalleryShot, index: number) => {
    setEditingGallery({ ...g, id: g.id || String(index) });
    setGalleryFormData({
      src: g.src,
      alt: g.alt,
    });
    setIsGalleryFormOpen(true);
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      src: galleryFormData.src,
      alt: galleryFormData.alt,
    };

    if (mongoConfigured) {
      try {
        await saveGalleryItem({
          ...(editingGallery?.id ? { id: editingGallery.id } : {}),
          ...payload,
        });
        toast.success(editingGallery ? "Gallery item updated" : "Gallery item added");
        setIsGalleryFormOpen(false);
        loadGallery();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to save gallery item");
      }
    } else {
      const currentList = [...galleryList];
      if (editingGallery) {
        const idStr = editingGallery.id;
        const idx = Number(idStr);
        if (!isNaN(idx) && idx >= 0 && idx < currentList.length) {
          currentList[idx] = payload;
        } else {
          const findIdx = currentList.findIndex(g => g.src === editingGallery.src);
          if (findIdx > -1) currentList[findIdx] = payload;
        }
      } else {
        currentList.push(payload);
      }
      localStorage.setItem("gupta_gallery", JSON.stringify(currentList));
      setGalleryList(currentList);
      setIsGalleryFormOpen(false);
      toast.success("Gallery item saved locally");
    }
  };

  const handleDeleteGallery = async (g: GalleryShot, index: number) => {
    if (!confirm("Are you sure you want to delete this gallery item?")) return;

    if (mongoConfigured && g.id) {
      try {
        await deleteGalleryItem(g.id);
        toast.success("Gallery item deleted");
        loadGallery();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to delete gallery item");
      }
    } else {
      const newList = galleryList.filter((_, idx) => idx !== index);
      localStorage.setItem("gupta_gallery", JSON.stringify(newList));
      setGalleryList(newList);
      toast.success("Gallery item deleted locally");
    }
  };

  // Dealerships CRUD
  const openAddPartnerForm = () => {
    setEditingPartner(null);
    setPartnerFormData({
      name: "",
      logoUrl: "",
    });
    setIsPartnerFormOpen(true);
  };

  const openEditPartnerForm = (p: Partner, index: number) => {
    setEditingPartner({ ...p, id: p.id || String(index) });
    setPartnerFormData({
      name: p.name,
      logoUrl: p.logoUrl,
    });
    setIsPartnerFormOpen(true);
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: partnerFormData.name,
      logoUrl: partnerFormData.logoUrl,
    };

    if (mongoConfigured) {
      try {
        await savePartner({
          ...(editingPartner?.id ? { id: editingPartner.id } : {}),
          ...payload,
        });
        toast.success(editingPartner ? "Dealership updated" : "Dealership added");
        setIsPartnerFormOpen(false);
        loadPartners();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to save dealership");
      }
    } else {
      const currentList = [...partnersList];
      if (editingPartner) {
        const idStr = editingPartner.id;
        const idx = Number(idStr);
        if (!isNaN(idx) && idx >= 0 && idx < currentList.length) {
          currentList[idx] = payload;
        } else {
          const findIdx = currentList.findIndex(p => p.name === editingPartner.name);
          if (findIdx > -1) currentList[findIdx] = payload;
        }
      } else {
        currentList.push(payload);
      }
      localStorage.setItem("gupta_partners", JSON.stringify(currentList));
      setPartnersList(currentList);
      setIsPartnerFormOpen(false);
      toast.success("Dealership saved locally");
    }
  };

  const handleDeletePartner = async (p: Partner, index: number) => {
    if (!confirm("Are you sure you want to delete this dealership brand?")) return;

    if (mongoConfigured && p.id) {
      try {
        await deletePartner(p.id);
        toast.success("Dealership deleted");
        loadPartners();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to delete dealership");
      }
    } else {
      const newList = partnersList.filter((_, idx) => idx !== index);
      localStorage.setItem("gupta_partners", JSON.stringify(newList));
      setPartnersList(newList);
      toast.success("Dealership deleted locally");
    }
  };

  // Category CRUD
  const openAddCategoryForm = () => {
    setEditingCategory(null);
    setCategoryFormData({
      name: "",
      slug: "",
      blurb: "",
    });
    setIsCategoryFormOpen(true);
  };

  const openEditCategoryForm = (c: DbCategory) => {
    setEditingCategory(c);
    setCategoryFormData({
      name: c.name,
      slug: c.slug,
      blurb: c.blurb || "",
    });
    setIsCategoryFormOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = editingCategory ? editingCategory.slug : (categoryFormData.slug || categoryFormData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
    const payload = {
      name: categoryFormData.name,
      slug: slug,
      blurb: categoryFormData.blurb,
    };

    if (mongoConfigured) {
      try {
        await saveCategory(payload);
        toast.success("Category saved successfully");
        setIsCategoryFormOpen(false);
        loadCategories();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to save category");
      }
    } else {
      const list = [...categories];
      const idx = list.findIndex((c) => c.slug === payload.slug);
      if (idx > -1) list[idx] = payload;
      else list.push(payload);
      localStorage.setItem("gupta_categories", JSON.stringify(list));
      setCategories(list);
      setIsCategoryFormOpen(false);
      toast.success("Category saved locally");
    }
  };

  const handleDeleteCategory = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this category? Any products currently in this category will remain, but the category itself will be removed.")) return;
    if (mongoConfigured) {
      try {
        await saveCategory({ slug, name: "" }, true);
        toast.success("Category deleted");
        loadCategories();
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : "Failed to delete category");
      }
    } else {
      const list = categories.filter((c) => c.slug !== slug);
      localStorage.setItem("gupta_categories", JSON.stringify(list));
      setCategories(list);
      toast.success("Category deleted locally");
    }
  };

  // Products filtering helpers
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    categories.forEach((cat) => {
      counts[cat.slug] = products.filter((p) => p.categorySlug === cat.slug).length;
    });
    return counts;
  }, [products, categories]);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (selectedCategorySlug !== "all") {
      list = list.filter((p) => p.categorySlug === selectedCategorySlug);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      );
    }
    return list;
  }, [products, selectedCategorySlug, searchQuery]);

  if (!isLoggedIn) {
    return (
      <main className="bg-ink min-h-screen text-cream flex flex-col justify-between">
        <Nav />
        <div className="flex-1 flex items-center justify-center pt-32 pb-20 px-4">
          <form onSubmit={handleLogin} className="w-full max-w-sm border border-cream/10 bg-background/50 p-8 rounded-lg backdrop-blur-xl space-y-6">
            <div className="flex justify-center">
              <Lock className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-center font-serif text-2xl font-light">Admin Access</h1>
            
            <div>
              <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Username / Email</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-accent hover:bg-accent/90 text-ink font-semibold tracking-widest text-xs uppercase transition-colors rounded cursor-pointer"
            >
              Sign In
            </button>
            <p className="text-[10px] text-center text-cream/40">Sign in with your configured admin credentials</p>
          </form>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-ink min-h-screen text-cream">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 pt-36 pb-24 sm:pt-44">
        {/* Header toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-cream/10 pb-6">
          <div>
            <h1 className="font-serif text-3xl font-light">Admin Dashboard</h1>
            <p className="text-xs text-cream/50 mt-1">Manage products, customer testimonials, dealerships, and showroom/portfolio gallery photos.</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-4 py-2 border border-cream/20 hover:border-red-400 hover:text-red-400 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-cream/10 mt-8 gap-6 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab("products")}
            className={`pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "products" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> Products
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "categories" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"
            }`}
          >
            <FolderOpen className="w-4 h-4" /> Categories
          </button>
          <button
            onClick={() => setActiveTab("partners")}
            className={`pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "partners" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Dealerships
          </button>
          <button
            onClick={() => setActiveTab("gallery")}
            className={`pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "gallery" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"
            }`}
          >
            <ImageIcon className="w-4 h-4" /> Gallery Photos
          </button>
          <button
            onClick={() => setActiveTab("testimonials")}
            className={`pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "testimonials" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Testimonials
          </button>
        </div>

        {/* -------------------- TAB: PRODUCTS -------------------- */}
        {activeTab === "products" && (
          <div className="mt-8 space-y-8">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <h2 className="text-xl font-serif text-accent font-light">Product Catalog</h2>
              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                {/* Product Search Box */}
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-cream/40" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name or brand..."
                    className="w-full bg-ink/50 border border-cream/20 rounded pl-9 pr-3 py-2 text-xs focus:border-accent focus:outline-none text-cream"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-2.5 text-cream/40 hover:text-cream"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  onClick={openAddProductForm}
                  className="flex items-center justify-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer w-full md:w-auto whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" /> Add Product
                </button>
              </div>
            </div>

            {/* Layout with Categories sidebar and Product Cards */}
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Category sidebar list */}
              <aside className="w-full lg:w-64 shrink-0 bg-background/25 border border-cream/10 rounded-lg p-4">
                <h4 className="text-[10px] tracking-widest text-cream/50 uppercase font-semibold mb-4 px-2">Categories</h4>
                <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-2 lg:pb-0 no-scrollbar">
                  <button
                    onClick={() => setSelectedCategorySlug("all")}
                    className={`flex items-center justify-between text-left px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap lg:whitespace-normal cursor-pointer w-full ${
                      selectedCategorySlug === "all" ? "bg-accent/10 text-accent" : "hover:bg-cream/5 text-cream/80"
                    }`}
                  >
                    <span>All Products</span>
                    <span className="ml-2 bg-cream/15 text-cream/60 text-[9px] px-1.5 py-0.5 rounded-full">{categoryCounts.all}</span>
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      onClick={() => setSelectedCategorySlug(cat.slug)}
                      className={`flex items-center justify-between text-left px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap lg:whitespace-normal cursor-pointer w-full ${
                        selectedCategorySlug === cat.slug ? "bg-accent/10 text-accent" : "hover:bg-cream/5 text-cream/80"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="ml-2 bg-cream/15 text-cream/60 text-[9px] px-1.5 py-0.5 rounded-full">{categoryCounts[cat.slug] || 0}</span>
                    </button>
                  ))}
                </nav>
              </aside>

              {/* Product list as Cards */}
              <div className="flex-1">
                {loadingProducts ? (
                  <div className="text-center py-20 animate-pulse text-sm text-cream/60">Loading products...</div>
                ) : filteredProducts.length === 0 ? (
                  <div className="text-center py-20 text-sm text-cream/50 border border-dashed border-cream/10 rounded-lg">
                    No products found matching the criteria. Add a new product or modify your search.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map((p) => (
                      <div 
                        key={p.slug} 
                        className="group flex flex-col justify-between border border-cream/10 bg-background/25 hover:border-cream/20 transition-all rounded-lg overflow-hidden"
                      >
                        <div className="relative aspect-video w-full bg-ink/40 border-b border-cream/10 overflow-hidden">
                          <img 
                            src={p.image || "/logo.jpg"} 
                            alt={p.name} 
                            className="size-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/logo.jpg";
                            }}
                          />
                          {p.badge && (
                            <span className="absolute top-2 left-2 text-[8px] font-bold bg-accent text-ink px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {p.badge.replace("_", " ")}
                            </span>
                          )}
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-[9px] tracking-widest text-cream/40 uppercase mb-1 font-mono">
                              {p.categoryName} • {p.brand}
                            </p>
                            <h3 className="font-serif text-base text-cream/90 font-light line-clamp-1">{p.name}</h3>
                            <p className="text-xs text-cream/60 line-clamp-2 mt-1.5 font-light">{p.description || "No description provided."}</p>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-cream/5">
                            <span className="text-xs font-semibold text-accent">
                              {p.price ? `₹${p.price.toLocaleString("en-IN")} ${p.unit || ""}` : "Price: Request"}
                            </span>
                            
                            <div className="flex gap-2">
                              <button
                                onClick={() => openEditProductForm(p)}
                                className="p-1.5 hover:bg-accent/10 hover:text-accent rounded transition-all cursor-pointer"
                                title="Edit Product"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.slug)}
                                className="p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded transition-all cursor-pointer"
                                title="Delete Product"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Product Add/Edit SIDE DRAWER */}
            {isProductFormOpen && (
              <>
                {/* Backdrop overlay */}
                <div 
                  className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
                  onClick={() => setIsProductFormOpen(false)}
                />
                
                {/* Slide-out drawer panel */}
                <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-ink/95 border-l border-cream/20 shadow-2xl p-6 overflow-y-auto transform transition-transform duration-300 backdrop-blur-md flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center border-b border-cream/10 pb-4 mb-6">
                      <h3 className="text-xl font-serif text-accent">
                        {editingProduct ? `Edit Product: ${editingProduct.name}` : "Add New Product"}
                      </h3>
                      <button 
                        onClick={() => setIsProductFormOpen(false)}
                        className="text-cream/50 hover:text-cream cursor-pointer p-1"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form id="productDrawerForm" onSubmit={handleSaveProduct} className="space-y-6">
                      <div>
                        <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Product Name</label>
                        <input
                          type="text"
                          required
                          value={productFormData.name}
                          onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
                          placeholder="e.g. Glazed Vitrified Tiles"
                          className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Brand</label>
                          <input
                            type="text"
                            required
                            value={productFormData.brand}
                            onChange={(e) => setProductFormData({ ...productFormData, brand: e.target.value })}
                            placeholder="e.g. AGL Tiles"
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Category</label>
                          <select
                            value={productFormData.categorySlug}
                            onChange={(e) => {
                              const slug = e.target.value;
                              const cat = categories.find((c) => c.slug === slug);
                              setProductFormData({
                                ...productFormData,
                                categorySlug: slug,
                                categoryName: cat ? cat.name : "Tiles",
                              });
                            }}
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          >
                            {categories.map((c) => (
                              <option key={c.slug} value={c.slug}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Price (INR)</label>
                          <input
                            type="number"
                            value={productFormData.price}
                            onChange={(e) => setProductFormData({ ...productFormData, price: e.target.value })}
                            placeholder="Leave empty for request"
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Unit</label>
                          <input
                            type="text"
                            value={productFormData.unit}
                            onChange={(e) => setProductFormData({ ...productFormData, unit: e.target.value })}
                            placeholder="per sq ft"
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Product Badge</label>
                          <select
                            value={productFormData.badge}
                            onChange={(e) => setProductFormData({ ...productFormData, badge: e.target.value as ProductBadge | "" })}
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          >
                            <option value="">No Badge</option>
                            <option value="new">New Arrival</option>
                            <option value="trending">Trending</option>
                            <option value="out_of_stock">Out of Stock</option>
                            <option value="coming_soon">Coming Soon</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Color</label>
                          <input
                            type="text"
                            value={productFormData.color}
                            onChange={(e) => setProductFormData({ ...productFormData, color: e.target.value })}
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Size</label>
                          <input
                            type="text"
                            value={productFormData.size}
                            onChange={(e) => setProductFormData({ ...productFormData, size: e.target.value })}
                            placeholder="600x600 mm"
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Finish</label>
                          <input
                            type="text"
                            value={productFormData.finish}
                            onChange={(e) => setProductFormData({ ...productFormData, finish: e.target.value })}
                            className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Product Image URL</label>
                        <ImageUpload onUploaded={(url) => setProductFormData((f) => ({ ...f, image: url }))} />
                        <input
                          type="text"
                          value={productFormData.image}
                          onChange={(e) => setProductFormData({ ...productFormData, image: e.target.value })}
                          placeholder="e.g. /assets/prod-tiles.jpg or web url"
                          className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream mb-2"
                        />
                        <div className="flex items-center gap-3 bg-ink/40 p-2.5 rounded border border-cream/10">
                          <div className="size-16 rounded border border-cream/10 overflow-hidden bg-ink/20 flex items-center justify-center shrink-0">
                            <img 
                              src={productFormData.image || "/logo.jpg"} 
                              alt="Preview" 
                              className="size-full object-cover"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = "/logo.jpg";
                              }}
                            />
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold text-accent uppercase">Card Image Preview</p>
                            <p className="text-[9px] text-cream/50 mt-0.5">Preview displays the active card image. Falls back to default logo if URL is invalid.</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Description</label>
                        <textarea
                          value={productFormData.description}
                          onChange={(e) => setProductFormData({ ...productFormData, description: e.target.value })}
                          rows={3}
                          className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                        />
                      </div>
                    </form>
                  </div>

                  <div className="flex gap-4 border-t border-cream/10 pt-4 mt-6">
                    <button
                      type="submit"
                      form="productDrawerForm"
                      className="flex-1 py-3 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer"
                    >
                      Save Product
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsProductFormOpen(false)}
                      className="px-6 py-3 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* -------------------- TAB: TESTIMONIALS -------------------- */}
        {activeTab === "testimonials" && (
          <div className="mt-8 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif text-accent font-light">Client Testimonials</h2>
              {!isTestimonialFormOpen && (
                <button
                  onClick={openAddTestimonialForm}
                  className="flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Testimonial
                </button>
              )}
            </div>

            {/* Testimonial Add/Edit Form */}
            {isTestimonialFormOpen && (
              <form onSubmit={handleSaveTestimonial} className="border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6">
                <h3 className="text-lg font-serif text-accent border-b border-cream/10 pb-2">
                  {editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Author Name</label>
                    <input
                      type="text"
                      required
                      value={testimonialFormData.name}
                      onChange={(e) => setTestimonialFormData({ ...testimonialFormData, name: e.target.value })}
                      placeholder="e.g. Local Contractor"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Role / Location</label>
                    <input
                      type="text"
                      value={testimonialFormData.role}
                      onChange={(e) => setTestimonialFormData({ ...testimonialFormData, role: e.target.value })}
                      placeholder="e.g. Jhansi"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Quote / Review</label>
                  <textarea
                    required
                    value={testimonialFormData.quote}
                    onChange={(e) => setTestimonialFormData({ ...testimonialFormData, quote: e.target.value })}
                    rows={4}
                    placeholder="Reliable supply, every single time..."
                    className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer"
                  >
                    Save Testimonial
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsTestimonialFormOpen(false)}
                    className="px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Testimonials table */}
            <div className="overflow-x-auto border border-cream/10 rounded-lg bg-background/30 backdrop-blur-xl">
              {loadingTestimonials ? (
                <div className="text-center py-20 animate-pulse text-sm text-cream/60">Loading testimonials...</div>
              ) : testimonialsList.length === 0 ? (
                <div className="text-center py-20 text-sm text-cream/50">No testimonials found.</div>
              ) : (
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-cream/15 text-[10px] tracking-wider uppercase text-cream/50">
                      <th className="p-4 w-1/4">Name</th>
                      <th className="p-4 w-1/4">Role / Location</th>
                      <th className="p-4 w-2/5">Quote</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream/10">
                    {testimonialsList.map((t, index) => (
                      <tr key={index} className="hover:bg-cream/5 transition-colors">
                        <td className="p-4 font-medium">{t.name}</td>
                        <td className="p-4 text-cream/70">{t.role || "-"}</td>
                        <td className="p-4 text-cream/60 italic text-xs line-clamp-2 mt-3 block">{t.quote}</td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-3">
                            <button
                              onClick={() => openEditTestimonialForm(t, index)}
                              className="p-1 hover:text-accent transition-colors"
                              title="Edit Testimonial"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteTestimonial(t, index)}
                              className="p-1 hover:text-red-400 transition-colors"
                              title="Delete Testimonial"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* -------------------- TAB: DEALERSHIPS -------------------- */}
        {activeTab === "partners" && (
          <div className="mt-8 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif text-accent font-light">Authorized Dealership Brands</h2>
              {!isPartnerFormOpen && (
                <button
                  onClick={openAddPartnerForm}
                  className="flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Dealership
                </button>
              )}
            </div>

            {/* Dealership Partner Add/Edit Form */}
            {isPartnerFormOpen && (
              <form onSubmit={handleSavePartner} className="border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6">
                <h3 className="text-lg font-serif text-accent border-b border-cream/10 pb-2">
                  {editingPartner ? "Edit Dealership Partner" : "Add New Dealership Brand"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Brand / Partner Name</label>
                    <input
                      type="text"
                      required
                      value={partnerFormData.name}
                      onChange={(e) => setPartnerFormData({ ...partnerFormData, name: e.target.value })}
                      placeholder="e.g. Hindware or AGL Tiles"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Logo URL (Optional)</label>
                    <ImageUpload maxSide={800} label="Upload logo" onUploaded={(url) => setPartnerFormData((f) => ({ ...f, logoUrl: url }))} />
                    <input
                      type="text"
                      value={partnerFormData.logoUrl}
                      onChange={(e) => setPartnerFormData({ ...partnerFormData, logoUrl: e.target.value })}
                      placeholder="e.g. /assets/agl-logo.png or web url"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] tracking-widest text-cream/60 uppercase">Logo Preview</label>
                  <div className="h-24 w-48 border border-dashed border-cream/15 rounded-lg overflow-hidden bg-ink/20 flex items-center justify-center p-4">
                    {partnerFormData.logoUrl ? (
                      <img 
                        src={partnerFormData.logoUrl} 
                        alt="Logo Preview" 
                        className="max-h-12 object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="text-center">
                        <span className="font-serif text-xs text-cream/50 block">{partnerFormData.name || "Brand Name"}</span>
                        <span className="text-[8px] text-cream/35 tracking-wider uppercase mt-1 block">[No Logo File]</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer"
                  >
                    Save Dealership
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPartnerFormOpen(false)}
                    className="px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Dealership list grid */}
            {loadingPartners ? (
              <div className="text-center py-20 animate-pulse text-sm text-cream/60">Loading dealerships...</div>
            ) : partnersList.length === 0 ? (
              <div className="text-center py-20 text-sm text-cream/50">No dealership brands found. Add your first dealership brand.</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {partnersList.map((p, index) => (
                  <div key={index} className="flex h-28 flex-col items-center justify-between rounded-lg border border-dashed border-cream/15 bg-background/25 p-4 transition-all duration-300 hover:border-accent hover:bg-muted/10 relative group">
                    <div className="flex-1 flex items-center justify-center w-full">
                      {p.logoUrl ? (
                        <img
                          src={p.logoUrl}
                          alt={`${p.name} Logo`}
                          className="max-h-12 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="text-center">
                          <span className="font-serif text-xs text-cream/80 block">{p.name}</span>
                          <span className="block text-[8px] tracking-widest text-cream/40 uppercase mt-0.5">[Logo]</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 justify-center w-full mt-2 border-t border-cream/5 pt-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEditPartnerForm(p, index)}
                        className="text-cream/55 hover:text-accent p-0.5 rounded"
                        title="Edit Dealership"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeletePartner(p, index)}
                        className="text-cream/55 hover:text-red-400 p-0.5 rounded"
                        title="Delete Dealership"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* -------------------- TAB: GALLERY PHOTOS -------------------- */}
        {activeTab === "gallery" && (
          <div className="mt-8 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif text-accent font-light">Showroom & Work Gallery</h2>
              {!isGalleryFormOpen && (
                <button
                  onClick={openAddGalleryForm}
                  className="flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Photo
                </button>
              )}
            </div>

            {/* Gallery Add/Edit Form */}
            {isGalleryFormOpen && (
              <form onSubmit={handleSaveGallery} className="border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6">
                <h3 className="text-lg font-serif text-accent border-b border-cream/10 pb-2">
                  {editingGallery ? "Edit Gallery Item" : "Add New Gallery Item"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Image URL</label>
                    <ImageUpload onUploaded={(url) => setGalleryFormData((f) => ({ ...f, src: url }))} />
                    <input
                      type="text"
                      required
                      value={galleryFormData.src}
                      onChange={(e) => setGalleryFormData({ ...galleryFormData, src: e.target.value })}
                      placeholder="e.g. /assets/gallery-1.jpg or web url"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Alt Text / Description</label>
                    <input
                      type="text"
                      required
                      value={galleryFormData.alt}
                      onChange={(e) => setGalleryFormData({ ...galleryFormData, alt: e.target.value })}
                      placeholder="e.g. Installed porcelain flooring"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] tracking-widest text-cream/60 uppercase">Photo Preview</label>
                  <div className="w-full max-w-xs h-48 border border-cream/10 rounded-lg overflow-hidden bg-ink/20 flex items-center justify-center">
                    <img 
                      src={galleryFormData.src || "/logo.jpg"} 
                      alt="Preview" 
                      className="size-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/logo.jpg";
                      }}
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer"
                  >
                    Save Gallery Item
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsGalleryFormOpen(false)}
                    className="px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Gallery list grid */}
            {loadingGallery ? (
              <div className="text-center py-20 animate-pulse text-sm text-cream/60">Loading gallery...</div>
            ) : galleryList.length === 0 ? (
              <div className="text-center py-20 text-sm text-cream/50">No gallery photos found.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {galleryList.map((g, index) => (
                  <div key={index} className="border border-cream/10 rounded-lg overflow-hidden bg-background/30 backdrop-blur-xl group flex flex-col justify-between">
                    <div className="relative aspect-video bg-ink/40">
                      <img 
                        src={g.src || "/logo.jpg"} 
                        alt={g.alt} 
                        className="size-full object-cover"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/logo.jpg";
                        }}
                      />
                    </div>
                    <div className="p-4 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-[10px] tracking-widest text-cream/40 uppercase">Photo #{index + 1}</p>
                        <p className="text-xs text-cream/80 line-clamp-2">{g.alt}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditGalleryForm(g, index)}
                          className="p-1 hover:text-accent transition-colors"
                          title="Edit Gallery Item"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteGallery(g, index)}
                          className="p-1 hover:text-red-400 transition-colors"
                          title="Delete Gallery Item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* -------------------- TAB: CATEGORIES -------------------- */}
        {activeTab === "categories" && (
          <div className="mt-8 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif text-accent font-light">Product Categories</h2>
              {!isCategoryFormOpen && (
                <button
                  onClick={openAddCategoryForm}
                  className="flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Category
                </button>
              )}
            </div>

            {/* Category Add/Edit Form */}
            {isCategoryFormOpen && (
              <form onSubmit={handleSaveCategory} className="border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6">
                <h3 className="text-lg font-serif text-accent border-b border-cream/10 pb-2">
                  {editingCategory ? "Edit Category" : "Add New Category"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Category Name</label>
                    <input
                      type="text"
                      required
                      value={categoryFormData.name}
                      onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                      placeholder="e.g. Roof Tiles"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Slug (URL identifier)</label>
                    <input
                      type="text"
                      value={categoryFormData.slug}
                      onChange={(e) => setCategoryFormData({ ...categoryFormData, slug: e.target.value })}
                      placeholder="e.g. roof-tiles (Optional: auto-generated)"
                      className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-cream/60 uppercase mb-1">Description / Blurb</label>
                  <textarea
                    value={categoryFormData.blurb}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, blurb: e.target.value })}
                    placeholder="Short description of the products in this category..."
                    rows={3}
                    className="w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer"
                  >
                    Save Category
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsCategoryFormOpen(false)}
                    className="px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Categories list grid */}
            {loadingCategories ? (
              <div className="text-center py-20 animate-pulse text-sm text-cream/60">Loading categories...</div>
            ) : categories.length === 0 ? (
              <div className="text-center py-20 text-sm text-cream/50">No categories found. Add a category above.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {categories.map((c) => {
                  const pCount = products.filter((p) => p.categorySlug === c.slug).length;
                  return (
                    <div key={c.slug} className="border border-cream/10 rounded-lg overflow-hidden bg-background/30 backdrop-blur-xl group flex flex-col justify-between">
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-4">
                            <span className="text-[10px] tracking-widest text-cream/40 uppercase font-mono">{c.slug}</span>
                            <span className="bg-cream/10 text-cream/70 text-[9px] px-2 py-0.5 rounded-full">{pCount} {pCount === 1 ? "Product" : "Products"}</span>
                          </div>
                          <h3 className="font-serif text-lg text-cream/90 font-light mt-2">{c.name}</h3>
                          <p className="text-xs text-cream/60 line-clamp-3 mt-2 font-light">{c.blurb || "No description provided."}</p>
                        </div>
                        <div className="mt-6 flex justify-end gap-2 pt-3 border-t border-cream/5">
                          <button
                            onClick={() => openEditCategoryForm(c)}
                            className="p-1.5 hover:bg-accent/10 hover:text-accent rounded transition-all cursor-pointer"
                            title="Edit Category"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(c.slug)}
                            className="p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded transition-all cursor-pointer"
                            title="Delete Category"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
