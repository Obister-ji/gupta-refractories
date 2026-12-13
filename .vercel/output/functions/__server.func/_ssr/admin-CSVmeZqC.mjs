import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as Nav, t as Footer } from "./footer-ByfmOwOe.mjs";
import { _ as saveGalleryItem, a as deletePartner, b as saveTestimonial, c as getAdminSession, d as getPartners, f as getProducts, g as saveCategory, h as logoutAdmin, i as deleteGalleryItem, l as getCategories, m as loginAdmin, o as deleteProduct, p as getTestimonials, s as deleteTestimonial, u as getGallery, v as savePartner, y as saveProduct } from "./router-CWi8pJqj.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Search, d as MessageSquare, f as LogOut, g as FolderOpen, l as Plus, m as Image, n as Trash2, o as ShoppingBag, p as Lock, r as SquarePen, s as ShieldCheck, t as X } from "../_libs/lucide-react.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-CSVmeZqC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ENABLE_FALLBACK_LOGIN = false;
function AdminPage() {
	const [isLoggedIn, setIsLoggedIn] = (0, import_react.useState)(false);
	const [mongoConfigured, setMongoConfigured] = (0, import_react.useState)(false);
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("products");
	const [selectedCategorySlug, setSelectedCategorySlug] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [loadingProducts, setLoadingProducts] = (0, import_react.useState)(true);
	const [loadingTestimonials, setLoadingTestimonials] = (0, import_react.useState)(true);
	const [loadingGallery, setLoadingGallery] = (0, import_react.useState)(true);
	const [loadingPartners, setLoadingPartners] = (0, import_react.useState)(true);
	const [loadingCategories, setLoadingCategories] = (0, import_react.useState)(true);
	const [products, setProducts] = (0, import_react.useState)([]);
	const [testimonialsList, setTestimonialsList] = (0, import_react.useState)([]);
	const [galleryList, setGalleryList] = (0, import_react.useState)([]);
	const [partnersList, setPartnersList] = (0, import_react.useState)([]);
	const [categories, setCategories] = (0, import_react.useState)([]);
	const [editingProduct, setEditingProduct] = (0, import_react.useState)(null);
	const [isProductFormOpen, setIsProductFormOpen] = (0, import_react.useState)(false);
	const [productFormData, setProductFormData] = (0, import_react.useState)({
		name: "",
		brand: "",
		price: "",
		unit: "per sq ft",
		badge: "",
		color: "White",
		size: "",
		finish: "Matt",
		description: "",
		categorySlug: "tiles",
		categoryName: "Tiles",
		image: ""
	});
	const [editingTestimonial, setEditingTestimonial] = (0, import_react.useState)(null);
	const [isTestimonialFormOpen, setIsTestimonialFormOpen] = (0, import_react.useState)(false);
	const [testimonialFormData, setTestimonialFormData] = (0, import_react.useState)({
		quote: "",
		name: "",
		role: ""
	});
	const [editingGallery, setEditingGallery] = (0, import_react.useState)(null);
	const [isGalleryFormOpen, setIsGalleryFormOpen] = (0, import_react.useState)(false);
	const [galleryFormData, setGalleryFormData] = (0, import_react.useState)({
		src: "",
		alt: ""
	});
	const [editingPartner, setEditingPartner] = (0, import_react.useState)(null);
	const [isPartnerFormOpen, setIsPartnerFormOpen] = (0, import_react.useState)(false);
	const [partnerFormData, setPartnerFormData] = (0, import_react.useState)({
		name: "",
		logoUrl: ""
	});
	const [editingCategory, setEditingCategory] = (0, import_react.useState)(null);
	const [isCategoryFormOpen, setIsCategoryFormOpen] = (0, import_react.useState)(false);
	const [categoryFormData, setCategoryFormData] = (0, import_react.useState)({
		name: "",
		slug: "",
		blurb: ""
	});
	(0, import_react.useEffect)(() => {
		let active = true;
		getAdminSession().then((session) => {
			if (!active) return;
			setMongoConfigured(session.configured);
			if (session.authenticated) {
				setIsLoggedIn(true);
				return;
			}
			if (!session.configured && ENABLE_FALLBACK_LOGIN);
		}).catch((err) => {
			console.error("Failed to verify admin session", err);
		});
		return () => {
			active = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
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
	const handleLogin = async (e) => {
		e.preventDefault();
		try {
			const res = await loginAdmin(username, password);
			if (res.ok) {
				setIsLoggedIn(true);
				toast.success("Logged in successfully");
				return;
			}
			toast.error(res.error || "Invalid credentials.");
		} catch (err) {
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
		if (typeof window !== "undefined") sessionStorage.removeItem("admin_auth");
		toast.success("Logged out successfully");
	};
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
			categoryName: selectedCategorySlug !== "all" ? categories.find((c) => c.slug === selectedCategorySlug)?.name || "Tiles" : "Tiles",
			image: ""
		});
		setIsProductFormOpen(true);
	};
	const openEditProductForm = (p) => {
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
			image: p.image || ""
		});
		setIsProductFormOpen(true);
	};
	const handleSaveProduct = async (e) => {
		e.preventDefault();
		const slug = editingProduct ? editingProduct.slug : productFormData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
		const matchedCategory = categories.find((c) => c.slug === productFormData.categorySlug);
		const productPayload = {
			name: productFormData.name,
			slug,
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
			...editingProduct ? { originalSlug: editingProduct.slug } : {}
		};
		if (mongoConfigured) try {
			await saveProduct(productPayload);
			toast.success(editingProduct ? "Product updated successfully" : "Product added successfully");
			setIsProductFormOpen(false);
			loadProducts();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save product");
		}
		else {
			const currentList = [...products];
			if (editingProduct) {
				const idx = currentList.findIndex((p) => p.slug === editingProduct.slug);
				if (idx > -1) currentList[idx] = {
					...currentList[idx],
					name: productFormData.name,
					brand: productFormData.brand,
					unit: productFormData.unit,
					color: productFormData.color,
					finish: productFormData.finish,
					description: productFormData.description,
					categorySlug: productFormData.categorySlug,
					categoryName: matchedCategory ? matchedCategory.name : "Tiles",
					image: productFormData.image || "/logo.jpg",
					...productFormData.price ? { price: Number(productFormData.price) } : {},
					...productFormData.badge ? { badge: productFormData.badge } : {},
					...productFormData.size ? { size: productFormData.size } : {}
				};
			} else currentList.push({
				slug,
				categorySlug: productFormData.categorySlug,
				categoryName: matchedCategory ? matchedCategory.name : "Tiles",
				name: productFormData.name,
				brand: productFormData.brand,
				unit: productFormData.unit,
				color: productFormData.color,
				finish: productFormData.finish,
				description: productFormData.description,
				image: productFormData.image || "/logo.jpg",
				...productFormData.price ? { price: Number(productFormData.price) } : {},
				...productFormData.badge ? { badge: productFormData.badge } : {},
				...productFormData.size ? { size: productFormData.size } : {}
			});
			localStorage.setItem("gupta_products", JSON.stringify(currentList));
			setProducts(currentList);
			setIsProductFormOpen(false);
			toast.success("Product saved locally");
		}
	};
	const handleDeleteProduct = async (slug) => {
		if (!confirm("Are you sure you want to delete this product?")) return;
		if (mongoConfigured) try {
			await deleteProduct(slug);
			toast.success("Product deleted");
			loadProducts();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to delete product");
		}
		else {
			const newList = products.filter((p) => p.slug !== slug);
			localStorage.setItem("gupta_products", JSON.stringify(newList));
			setProducts(newList);
			toast.success("Product deleted locally");
		}
	};
	const openAddTestimonialForm = () => {
		setEditingTestimonial(null);
		setTestimonialFormData({
			quote: "",
			name: "",
			role: ""
		});
		setIsTestimonialFormOpen(true);
	};
	const openEditTestimonialForm = (t, index) => {
		setEditingTestimonial({
			...t,
			id: t.id || String(index)
		});
		setTestimonialFormData({
			quote: t.quote,
			name: t.name,
			role: t.role
		});
		setIsTestimonialFormOpen(true);
	};
	const handleSaveTestimonial = async (e) => {
		e.preventDefault();
		const payload = {
			quote: testimonialFormData.quote,
			name: testimonialFormData.name,
			role: testimonialFormData.role
		};
		if (mongoConfigured) try {
			await saveTestimonial({
				...editingTestimonial?.id ? { id: editingTestimonial.id } : {},
				...payload
			});
			toast.success(editingTestimonial ? "Testimonial updated" : "Testimonial added");
			setIsTestimonialFormOpen(false);
			loadTestimonials();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save testimonial");
		}
		else {
			const currentList = [...testimonialsList];
			if (editingTestimonial) {
				const idStr = editingTestimonial.id;
				const idx = Number(idStr);
				if (!isNaN(idx) && idx >= 0 && idx < currentList.length) currentList[idx] = payload;
				else {
					const findIdx = currentList.findIndex((t) => t.name === editingTestimonial.name);
					if (findIdx > -1) currentList[findIdx] = payload;
				}
			} else currentList.push(payload);
			localStorage.setItem("gupta_testimonials", JSON.stringify(currentList));
			setTestimonialsList(currentList);
			setIsTestimonialFormOpen(false);
			toast.success("Testimonial saved locally");
		}
	};
	const handleDeleteTestimonial = async (t, index) => {
		if (!confirm("Are you sure you want to delete this testimonial?")) return;
		if (mongoConfigured && t.id) try {
			await deleteTestimonial(t.id);
			toast.success("Testimonial deleted");
			loadTestimonials();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to delete testimonial");
		}
		else {
			const newList = testimonialsList.filter((_, idx) => idx !== index);
			localStorage.setItem("gupta_testimonials", JSON.stringify(newList));
			setTestimonialsList(newList);
			toast.success("Testimonial deleted locally");
		}
	};
	const openAddGalleryForm = () => {
		setEditingGallery(null);
		setGalleryFormData({
			src: "",
			alt: ""
		});
		setIsGalleryFormOpen(true);
	};
	const openEditGalleryForm = (g, index) => {
		setEditingGallery({
			...g,
			id: g.id || String(index)
		});
		setGalleryFormData({
			src: g.src,
			alt: g.alt
		});
		setIsGalleryFormOpen(true);
	};
	const handleSaveGallery = async (e) => {
		e.preventDefault();
		const payload = {
			src: galleryFormData.src,
			alt: galleryFormData.alt
		};
		if (mongoConfigured) try {
			await saveGalleryItem({
				...editingGallery?.id ? { id: editingGallery.id } : {},
				...payload
			});
			toast.success(editingGallery ? "Gallery item updated" : "Gallery item added");
			setIsGalleryFormOpen(false);
			loadGallery();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save gallery item");
		}
		else {
			const currentList = [...galleryList];
			if (editingGallery) {
				const idStr = editingGallery.id;
				const idx = Number(idStr);
				if (!isNaN(idx) && idx >= 0 && idx < currentList.length) currentList[idx] = payload;
				else {
					const findIdx = currentList.findIndex((g) => g.src === editingGallery.src);
					if (findIdx > -1) currentList[findIdx] = payload;
				}
			} else currentList.push(payload);
			localStorage.setItem("gupta_gallery", JSON.stringify(currentList));
			setGalleryList(currentList);
			setIsGalleryFormOpen(false);
			toast.success("Gallery item saved locally");
		}
	};
	const handleDeleteGallery = async (g, index) => {
		if (!confirm("Are you sure you want to delete this gallery item?")) return;
		if (mongoConfigured && g.id) try {
			await deleteGalleryItem(g.id);
			toast.success("Gallery item deleted");
			loadGallery();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to delete gallery item");
		}
		else {
			const newList = galleryList.filter((_, idx) => idx !== index);
			localStorage.setItem("gupta_gallery", JSON.stringify(newList));
			setGalleryList(newList);
			toast.success("Gallery item deleted locally");
		}
	};
	const openAddPartnerForm = () => {
		setEditingPartner(null);
		setPartnerFormData({
			name: "",
			logoUrl: ""
		});
		setIsPartnerFormOpen(true);
	};
	const openEditPartnerForm = (p, index) => {
		setEditingPartner({
			...p,
			id: p.id || String(index)
		});
		setPartnerFormData({
			name: p.name,
			logoUrl: p.logoUrl
		});
		setIsPartnerFormOpen(true);
	};
	const handleSavePartner = async (e) => {
		e.preventDefault();
		const payload = {
			name: partnerFormData.name,
			logoUrl: partnerFormData.logoUrl
		};
		if (mongoConfigured) try {
			await savePartner({
				...editingPartner?.id ? { id: editingPartner.id } : {},
				...payload
			});
			toast.success(editingPartner ? "Dealership updated" : "Dealership added");
			setIsPartnerFormOpen(false);
			loadPartners();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save dealership");
		}
		else {
			const currentList = [...partnersList];
			if (editingPartner) {
				const idStr = editingPartner.id;
				const idx = Number(idStr);
				if (!isNaN(idx) && idx >= 0 && idx < currentList.length) currentList[idx] = payload;
				else {
					const findIdx = currentList.findIndex((p) => p.name === editingPartner.name);
					if (findIdx > -1) currentList[findIdx] = payload;
				}
			} else currentList.push(payload);
			localStorage.setItem("gupta_partners", JSON.stringify(currentList));
			setPartnersList(currentList);
			setIsPartnerFormOpen(false);
			toast.success("Dealership saved locally");
		}
	};
	const handleDeletePartner = async (p, index) => {
		if (!confirm("Are you sure you want to delete this dealership brand?")) return;
		if (mongoConfigured && p.id) try {
			await deletePartner(p.id);
			toast.success("Dealership deleted");
			loadPartners();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to delete dealership");
		}
		else {
			const newList = partnersList.filter((_, idx) => idx !== index);
			localStorage.setItem("gupta_partners", JSON.stringify(newList));
			setPartnersList(newList);
			toast.success("Dealership deleted locally");
		}
	};
	const openAddCategoryForm = () => {
		setEditingCategory(null);
		setCategoryFormData({
			name: "",
			slug: "",
			blurb: ""
		});
		setIsCategoryFormOpen(true);
	};
	const openEditCategoryForm = (c) => {
		setEditingCategory(c);
		setCategoryFormData({
			name: c.name,
			slug: c.slug,
			blurb: c.blurb || ""
		});
		setIsCategoryFormOpen(true);
	};
	const handleSaveCategory = async (e) => {
		e.preventDefault();
		const slug = editingCategory ? editingCategory.slug : categoryFormData.slug || categoryFormData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
		const payload = {
			name: categoryFormData.name,
			slug,
			blurb: categoryFormData.blurb
		};
		if (mongoConfigured) try {
			await saveCategory(payload);
			toast.success("Category saved successfully");
			setIsCategoryFormOpen(false);
			loadCategories();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save category");
		}
		else {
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
	const handleDeleteCategory = async (slug) => {
		if (!confirm("Are you sure you want to delete this category? Any products currently in this category will remain, but the category itself will be removed.")) return;
		if (mongoConfigured) try {
			await saveCategory({
				slug,
				name: ""
			}, true);
			toast.success("Category deleted");
			loadCategories();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to delete category");
		}
		else {
			const list = categories.filter((c) => c.slug !== slug);
			localStorage.setItem("gupta_categories", JSON.stringify(list));
			setCategories(list);
			toast.success("Category deleted locally");
		}
	};
	const categoryCounts = (0, import_react.useMemo)(() => {
		const counts = { all: products.length };
		categories.forEach((cat) => {
			counts[cat.slug] = products.filter((p) => p.categorySlug === cat.slug).length;
		});
		return counts;
	}, [products, categories]);
	const filteredProducts = (0, import_react.useMemo)(() => {
		let list = products;
		if (selectedCategorySlug !== "all") list = list.filter((p) => p.categorySlug === selectedCategorySlug);
		if (searchQuery.trim()) {
			const q = searchQuery.toLowerCase();
			list = list.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
		}
		return list;
	}, [
		products,
		selectedCategorySlug,
		searchQuery
	]);
	if (!isLoggedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "bg-ink min-h-screen text-cream flex flex-col justify-between",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 flex items-center justify-center pt-32 pb-20 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleLogin,
					className: "w-full max-w-sm border border-cream/10 bg-background/50 p-8 rounded-lg backdrop-blur-xl space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-12 h-12 text-accent" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-center font-serif text-2xl font-light",
							children: "Admin Access"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
							children: "Username / Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: username,
							onChange: (e) => setUsername(e.target.value),
							placeholder: "admin",
							className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							required: true,
							value: password,
							onChange: (e) => setPassword(e.target.value),
							placeholder: "••••••••",
							className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full py-2.5 bg-accent hover:bg-accent/90 text-ink font-semibold tracking-widest text-xs uppercase transition-colors rounded cursor-pointer",
							children: "Sign In"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-center text-cream/40",
							children: "Sign in with your configured admin credentials"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "bg-ink min-h-screen text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6 pt-36 pb-24 sm:pt-44",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-6 border-b border-cream/10 pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-serif text-3xl font-light",
							children: "Admin Dashboard"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-cream/50 mt-1",
							children: "Manage products, customer testimonials, dealerships, and showroom/portfolio gallery photos."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleLogout,
								className: "flex items-center gap-1.5 px-4 py-2 border border-cream/20 hover:border-red-400 hover:text-red-400 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), " Logout"]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex border-b border-cream/10 mt-8 gap-6 overflow-x-auto no-scrollbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("products"),
								className: `pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "products" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4" }), " Products"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("categories"),
								className: `pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "categories" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-4 h-4" }), " Categories"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("partners"),
								className: `pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "partners" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), " Dealerships"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("gallery"),
								className: `pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "gallery" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-4 h-4" }), " Gallery Photos"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("testimonials"),
								className: `pb-3 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "testimonials" ? "border-accent text-accent" : "border-transparent text-cream/60 hover:text-cream"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4" }), " Testimonials"]
							})
						]
					}),
					activeTab === "products" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-between items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-serif text-accent font-light",
									children: "Product Catalog"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-4 w-full md:w-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative w-full md:w-72",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 w-4 h-4 text-cream/40" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: searchQuery,
												onChange: (e) => setSearchQuery(e.target.value),
												placeholder: "Search name or brand...",
												className: "w-full bg-ink/50 border border-cream/20 rounded pl-9 pr-3 py-2 text-xs focus:border-accent focus:outline-none text-cream"
											}),
											searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setSearchQuery(""),
												className: "absolute right-3 top-2.5 text-cream/40 hover:text-cream",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: openAddProductForm,
										className: "flex items-center justify-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer w-full md:w-auto whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Product"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col lg:flex-row gap-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
									className: "w-full lg:w-64 shrink-0 bg-background/25 border border-cream/10 rounded-lg p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-[10px] tracking-widest text-cream/50 uppercase font-semibold mb-4 px-2",
										children: "Categories"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
										className: "flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-2 lg:pb-0 no-scrollbar",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setSelectedCategorySlug("all"),
											className: `flex items-center justify-between text-left px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap lg:whitespace-normal cursor-pointer w-full ${selectedCategorySlug === "all" ? "bg-accent/10 text-accent" : "hover:bg-cream/5 text-cream/80"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Products" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 bg-cream/15 text-cream/60 text-[9px] px-1.5 py-0.5 rounded-full",
												children: categoryCounts.all
											})]
										}), categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setSelectedCategorySlug(cat.slug),
											className: `flex items-center justify-between text-left px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap lg:whitespace-normal cursor-pointer w-full ${selectedCategorySlug === cat.slug ? "bg-accent/10 text-accent" : "hover:bg-cream/5 text-cream/80"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cat.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 bg-cream/15 text-cream/60 text-[9px] px-1.5 py-0.5 rounded-full",
												children: categoryCounts[cat.slug] || 0
											})]
										}, cat.slug))]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex-1",
									children: loadingProducts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center py-20 animate-pulse text-sm text-cream/60",
										children: "Loading products..."
									}) : filteredProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center py-20 text-sm text-cream/50 border border-dashed border-cream/10 rounded-lg",
										children: "No products found matching the criteria. Add a new product or modify your search."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6",
										children: filteredProducts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "group flex flex-col justify-between border border-cream/10 bg-background/25 hover:border-cream/20 transition-all rounded-lg overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative aspect-video w-full bg-ink/40 border-b border-cream/10 overflow-hidden",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: p.image || "/logo.jpg",
													alt: p.name,
													className: "size-full object-cover group-hover:scale-[1.02] transition-transform duration-200",
													onError: (e) => {
														e.currentTarget.onerror = null;
														e.currentTarget.src = "/logo.jpg";
													}
												}), p.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute top-2 left-2 text-[8px] font-bold bg-accent text-ink px-2 py-0.5 rounded-full uppercase tracking-wider",
													children: p.badge.replace("_", " ")
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 flex-1 flex flex-col justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[9px] tracking-widest text-cream/40 uppercase mb-1 font-mono",
														children: [
															p.categoryName,
															" • ",
															p.brand
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "font-serif text-base text-cream/90 font-light line-clamp-1",
														children: p.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-cream/60 line-clamp-2 mt-1.5 font-light",
														children: p.description || "No description provided."
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-4 flex items-center justify-between gap-3 pt-3 border-t border-cream/5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-semibold text-accent",
														children: p.price ? `₹${p.price.toLocaleString("en-IN")} ${p.unit || ""}` : "Price: Request"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => openEditProductForm(p),
															className: "p-1.5 hover:bg-accent/10 hover:text-accent rounded transition-all cursor-pointer",
															title: "Edit Product",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "w-3.5 h-3.5" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => handleDeleteProduct(p.slug),
															className: "p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded transition-all cursor-pointer",
															title: "Delete Product",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})]
													})]
												})]
											})]
										}, p.slug))
									})
								})]
							}),
							isProductFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity",
								onClick: () => setIsProductFormOpen(false)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-ink/95 border-l border-cream/20 shadow-2xl p-6 overflow-y-auto transform transition-transform duration-300 backdrop-blur-md flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between items-center border-b border-cream/10 pb-4 mb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-serif text-accent",
										children: editingProduct ? `Edit Product: ${editingProduct.name}` : "Add New Product"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setIsProductFormOpen(false),
										className: "text-cream/50 hover:text-cream cursor-pointer p-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									id: "productDrawerForm",
									onSubmit: handleSaveProduct,
									className: "space-y-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Product Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: productFormData.name,
											onChange: (e) => setProductFormData({
												...productFormData,
												name: e.target.value
											}),
											placeholder: "e.g. Glazed Vitrified Tiles",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Brand"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: productFormData.brand,
												onChange: (e) => setProductFormData({
													...productFormData,
													brand: e.target.value
												}),
												placeholder: "e.g. AGL Tiles",
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Category"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: productFormData.categorySlug,
												onChange: (e) => {
													const slug = e.target.value;
													const cat = categories.find((c) => c.slug === slug);
													setProductFormData({
														...productFormData,
														categorySlug: slug,
														categoryName: cat ? cat.name : "Tiles"
													});
												},
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream",
												children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: c.slug,
													children: c.name
												}, c.slug))
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Price (INR)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												value: productFormData.price,
												onChange: (e) => setProductFormData({
													...productFormData,
													price: e.target.value
												}),
												placeholder: "Leave empty for request",
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Unit"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: productFormData.unit,
												onChange: (e) => setProductFormData({
													...productFormData,
													unit: e.target.value
												}),
												placeholder: "per sq ft",
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Product Badge"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: productFormData.badge,
												onChange: (e) => setProductFormData({
													...productFormData,
													badge: e.target.value
												}),
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "No Badge"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "new",
														children: "New Arrival"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "trending",
														children: "Trending"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "out_of_stock",
														children: "Out of Stock"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "coming_soon",
														children: "Coming Soon"
													})
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Color"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: productFormData.color,
												onChange: (e) => setProductFormData({
													...productFormData,
													color: e.target.value
												}),
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Size"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: productFormData.size,
												onChange: (e) => setProductFormData({
													...productFormData,
													size: e.target.value
												}),
												placeholder: "600x600 mm",
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Finish"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: productFormData.finish,
												onChange: (e) => setProductFormData({
													...productFormData,
													finish: e.target.value
												}),
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
												children: "Product Image URL"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: productFormData.image,
												onChange: (e) => setProductFormData({
													...productFormData,
													image: e.target.value
												}),
												placeholder: "e.g. /assets/prod-tiles.jpg or web url",
												className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream mb-2"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 bg-ink/40 p-2.5 rounded border border-cream/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "size-16 rounded border border-cream/10 overflow-hidden bg-ink/20 flex items-center justify-center shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: productFormData.image || "/logo.jpg",
														alt: "Preview",
														className: "size-full object-cover",
														onError: (e) => {
															e.currentTarget.onerror = null;
															e.currentTarget.src = "/logo.jpg";
														}
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] font-semibold text-accent uppercase",
													children: "Card Image Preview"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[9px] text-cream/50 mt-0.5",
													children: "Preview displays the active card image. Falls back to default logo if URL is invalid."
												})] })]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Description"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: productFormData.description,
											onChange: (e) => setProductFormData({
												...productFormData,
												description: e.target.value
											}),
											rows: 3,
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] })
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-4 border-t border-cream/10 pt-4 mt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										form: "productDrawerForm",
										className: "flex-1 py-3 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer",
										children: "Save Product"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setIsProductFormOpen(false),
										className: "px-6 py-3 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer",
										children: "Cancel"
									})]
								})]
							})] })
						]
					}),
					activeTab === "testimonials" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-serif text-accent font-light",
									children: "Client Testimonials"
								}), !isTestimonialFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: openAddTestimonialForm,
									className: "flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Testimonial"]
								})]
							}),
							isTestimonialFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSaveTestimonial,
								className: "border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-serif text-accent border-b border-cream/10 pb-2",
										children: editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Author Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: testimonialFormData.name,
											onChange: (e) => setTestimonialFormData({
												...testimonialFormData,
												name: e.target.value
											}),
											placeholder: "e.g. Local Contractor",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Role / Location"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: testimonialFormData.role,
											onChange: (e) => setTestimonialFormData({
												...testimonialFormData,
												role: e.target.value
											}),
											placeholder: "e.g. Jhansi",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
										children: "Quote / Review"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										required: true,
										value: testimonialFormData.quote,
										onChange: (e) => setTestimonialFormData({
											...testimonialFormData,
											quote: e.target.value
										}),
										rows: 4,
										placeholder: "Reliable supply, every single time...",
										className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer",
											children: "Save Testimonial"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setIsTestimonialFormOpen(false),
											className: "px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer",
											children: "Cancel"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto border border-cream/10 rounded-lg bg-background/30 backdrop-blur-xl",
								children: loadingTestimonials ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center py-20 animate-pulse text-sm text-cream/60",
									children: "Loading testimonials..."
								}) : testimonialsList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center py-20 text-sm text-cream/50",
									children: "No testimonials found."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left text-sm border-collapse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-cream/15 text-[10px] tracking-wider uppercase text-cream/50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 w-1/4",
												children: "Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 w-1/4",
												children: "Role / Location"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 w-2/5",
												children: "Quote"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-right",
												children: "Actions"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-cream/10",
										children: testimonialsList.map((t, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-cream/5 transition-colors",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-medium",
													children: t.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 text-cream/70",
													children: t.role || "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 text-cream/60 italic text-xs line-clamp-2 mt-3 block",
													children: t.quote
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 text-right",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex justify-end gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => openEditTestimonialForm(t, index),
															className: "p-1 hover:text-accent transition-colors",
															title: "Edit Testimonial",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "w-4 h-4" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															onClick: () => handleDeleteTestimonial(t, index),
															className: "p-1 hover:text-red-400 transition-colors",
															title: "Delete Testimonial",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
														})]
													})
												})
											]
										}, index))
									})]
								})
							})
						]
					}),
					activeTab === "partners" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-serif text-accent font-light",
									children: "Authorized Dealership Brands"
								}), !isPartnerFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: openAddPartnerForm,
									className: "flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Dealership"]
								})]
							}),
							isPartnerFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSavePartner,
								className: "border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-serif text-accent border-b border-cream/10 pb-2",
										children: editingPartner ? "Edit Dealership Partner" : "Add New Dealership Brand"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Brand / Partner Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: partnerFormData.name,
											onChange: (e) => setPartnerFormData({
												...partnerFormData,
												name: e.target.value
											}),
											placeholder: "e.g. Hindware or AGL Tiles",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Logo URL (Optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: partnerFormData.logoUrl,
											onChange: (e) => setPartnerFormData({
												...partnerFormData,
												logoUrl: e.target.value
											}),
											placeholder: "e.g. /assets/agl-logo.png or web url",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase",
											children: "Logo Preview"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-24 w-48 border border-dashed border-cream/15 rounded-lg overflow-hidden bg-ink/20 flex items-center justify-center p-4",
											children: partnerFormData.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: partnerFormData.logoUrl,
												alt: "Logo Preview",
												className: "max-h-12 object-contain",
												onError: (e) => {
													e.target.style.display = "none";
												}
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-serif text-xs text-cream/50 block",
													children: partnerFormData.name || "Brand Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[8px] text-cream/35 tracking-wider uppercase mt-1 block",
													children: "[No Logo File]"
												})]
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer",
											children: "Save Dealership"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setIsPartnerFormOpen(false),
											className: "px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer",
											children: "Cancel"
										})]
									})
								]
							}),
							loadingPartners ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-20 animate-pulse text-sm text-cream/60",
								children: "Loading dealerships..."
							}) : partnersList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-20 text-sm text-cream/50",
								children: "No dealership brands found. Add your first dealership brand."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4",
								children: partnersList.map((p, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex h-28 flex-col items-center justify-between rounded-lg border border-dashed border-cream/15 bg-background/25 p-4 transition-all duration-300 hover:border-accent hover:bg-muted/10 relative group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-1 flex items-center justify-center w-full",
										children: p.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: p.logoUrl,
											alt: `${p.name} Logo`,
											className: "max-h-12 object-contain",
											onError: (e) => {
												e.target.style.display = "none";
											}
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-serif text-xs text-cream/80 block",
												children: p.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[8px] tracking-widest text-cream/40 uppercase mt-0.5",
												children: "[Logo]"
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2 justify-center w-full mt-2 border-t border-cream/5 pt-1.5 opacity-80 group-hover:opacity-100 transition-opacity",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => openEditPartnerForm(p, index),
											className: "text-cream/55 hover:text-accent p-0.5 rounded",
											title: "Edit Dealership",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "w-3.5 h-3.5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleDeletePartner(p, index),
											className: "text-cream/55 hover:text-red-400 p-0.5 rounded",
											title: "Delete Dealership",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
										})]
									})]
								}, index))
							})
						]
					}),
					activeTab === "gallery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-serif text-accent font-light",
									children: "Showroom & Work Gallery"
								}), !isGalleryFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: openAddGalleryForm,
									className: "flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Photo"]
								})]
							}),
							isGalleryFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSaveGallery,
								className: "border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-serif text-accent border-b border-cream/10 pb-2",
										children: editingGallery ? "Edit Gallery Item" : "Add New Gallery Item"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Image URL"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: galleryFormData.src,
											onChange: (e) => setGalleryFormData({
												...galleryFormData,
												src: e.target.value
											}),
											placeholder: "e.g. /assets/gallery-1.jpg or web url",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Alt Text / Description"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: galleryFormData.alt,
											onChange: (e) => setGalleryFormData({
												...galleryFormData,
												alt: e.target.value
											}),
											placeholder: "e.g. Installed porcelain flooring",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase",
											children: "Photo Preview"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full max-w-xs h-48 border border-cream/10 rounded-lg overflow-hidden bg-ink/20 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: galleryFormData.src || "/logo.jpg",
												alt: "Preview",
												className: "size-full object-cover",
												onError: (e) => {
													e.currentTarget.onerror = null;
													e.currentTarget.src = "/logo.jpg";
												}
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer",
											children: "Save Gallery Item"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setIsGalleryFormOpen(false),
											className: "px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer",
											children: "Cancel"
										})]
									})
								]
							}),
							loadingGallery ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-20 animate-pulse text-sm text-cream/60",
								children: "Loading gallery..."
							}) : galleryList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-20 text-sm text-cream/50",
								children: "No gallery photos found."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
								children: galleryList.map((g, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-cream/10 rounded-lg overflow-hidden bg-background/30 backdrop-blur-xl group flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative aspect-video bg-ink/40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: g.src || "/logo.jpg",
											alt: g.alt,
											className: "size-full object-cover",
											onError: (e) => {
												e.currentTarget.onerror = null;
												e.currentTarget.src = "/logo.jpg";
											}
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] tracking-widest text-cream/40 uppercase",
												children: ["Photo #", index + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-cream/80 line-clamp-2",
												children: g.alt
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => openEditGalleryForm(g, index),
												className: "p-1 hover:text-accent transition-colors",
												title: "Edit Gallery Item",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "w-3.5 h-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => handleDeleteGallery(g, index),
												className: "p-1 hover:text-red-400 transition-colors",
												title: "Delete Gallery Item",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										})]
									})]
								}, index))
							})
						]
					}),
					activeTab === "categories" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-serif text-accent font-light",
									children: "Product Categories"
								}), !isCategoryFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: openAddCategoryForm,
									className: "flex items-center gap-1.5 px-4 py-2 bg-accent text-ink hover:bg-accent/90 transition-colors text-xs font-bold tracking-wider uppercase rounded cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Category"]
								})]
							}),
							isCategoryFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSaveCategory,
								className: "border border-cream/10 bg-background/50 p-6 rounded-lg space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-serif text-accent border-b border-cream/10 pb-2",
										children: editingCategory ? "Edit Category" : "Add New Category"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Category Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: categoryFormData.name,
											onChange: (e) => setCategoryFormData({
												...categoryFormData,
												name: e.target.value
											}),
											placeholder: "e.g. Roof Tiles",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
											children: "Slug (URL identifier)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: categoryFormData.slug,
											onChange: (e) => setCategoryFormData({
												...categoryFormData,
												slug: e.target.value
											}),
											placeholder: "e.g. roof-tiles (Optional: auto-generated)",
											className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[10px] tracking-widest text-cream/60 uppercase mb-1",
										children: "Description / Blurb"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: categoryFormData.blurb,
										onChange: (e) => setCategoryFormData({
											...categoryFormData,
											blurb: e.target.value
										}),
										placeholder: "Short description of the products in this category...",
										rows: 3,
										className: "w-full bg-ink/50 border border-cream/20 rounded px-3 py-2 text-sm focus:border-accent focus:outline-none text-cream"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "px-6 py-2.5 bg-accent text-ink font-semibold tracking-wider text-xs uppercase hover:bg-accent/90 transition-colors rounded cursor-pointer",
											children: "Save Category"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setIsCategoryFormOpen(false),
											className: "px-6 py-2.5 border border-cream/20 text-cream/80 hover:bg-cream/10 transition-colors rounded cursor-pointer",
											children: "Cancel"
										})]
									})
								]
							}),
							loadingCategories ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-20 animate-pulse text-sm text-cream/60",
								children: "Loading categories..."
							}) : categories.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-20 text-sm text-cream/50",
								children: "No categories found. Add a category above."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
								children: categories.map((c) => {
									const pCount = products.filter((p) => p.categorySlug === c.slug).length;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "border border-cream/10 rounded-lg overflow-hidden bg-background/30 backdrop-blur-xl group flex flex-col justify-between",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-6 flex-1 flex flex-col justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between items-start gap-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] tracking-widest text-cream/40 uppercase font-mono",
														children: c.slug
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "bg-cream/10 text-cream/70 text-[9px] px-2 py-0.5 rounded-full",
														children: [
															pCount,
															" ",
															pCount === 1 ? "Product" : "Products"
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-serif text-lg text-cream/90 font-light mt-2",
													children: c.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-cream/60 line-clamp-3 mt-2 font-light",
													children: c.blurb || "No description provided."
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-6 flex justify-end gap-2 pt-3 border-t border-cream/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => openEditCategoryForm(c),
													className: "p-1.5 hover:bg-accent/10 hover:text-accent rounded transition-all cursor-pointer",
													title: "Edit Category",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "w-3.5 h-3.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => handleDeleteCategory(c.slug),
													className: "p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded transition-all cursor-pointer",
													title: "Delete Category",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
												})]
											})]
										})
									}, c.slug);
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
export { AdminPage as component };
