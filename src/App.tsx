import { useCallback, useEffect, useState } from "react";
import { AdvisoryModal } from "./components/AdvisoryModal";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { OrderDrawer } from "./components/OrderDrawer";
import { SearchOverlay } from "./components/SearchOverlay";
import { SizeGuideModal } from "./components/SizeGuideModal";
import { Toast } from "./components/Toast";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { PRODUCTS } from "./data/products";
import { useOrderBag } from "./hooks/useOrderBag";
import { usePersistentState } from "./hooks/usePersistentState";
import { AboutPage } from "./pages/AboutPage";
import { CatalogPage } from "./pages/CatalogPage";
import { ContactPage } from "./pages/ContactPage";
import { DesignerPage } from "./pages/DesignerPage";
import { DesignsPage } from "./pages/DesignsPage";
import { FaqPage } from "./pages/FaqPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { HomePage } from "./pages/HomePage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import type { CustomBraceletOrderData, Page, Product, SizeGuideTab } from "./types";
import { STORAGE_KEYS } from "./utils/storage";

const ADVISORY_SESSION_KEY = "aureo-advisory-seen-v1";

const HASH_TO_PAGE: Record<string, Page> = {
  inicio: "home",
  catalogo: "catalog",
  relojes: "watches",
  manillas: "bracelets",
  accesorios: "accessories",
  disenador: "designer",
  colecciones: "designs",
  favoritos: "favorites",
  nosotros: "about",
  faq: "faq",
  contacto: "contact",
};

const PAGE_TO_HASH: Record<Exclude<Page, "product">, string> = {
  home: "inicio",
  catalog: "catalogo",
  watches: "relojes",
  bracelets: "manillas",
  accessories: "accesorios",
  designer: "disenador",
  designs: "colecciones",
  favorites: "favoritos",
  about: "nosotros",
  faq: "faq",
  contact: "contacto",
};

function resolveInitialRoute(): { page: Page; product: Product } {
  const rawHash = window.location.hash.replace(/^#/, "");
  if (new URLSearchParams(rawHash).has("design")) {
    return { page: "designer", product: PRODUCTS[0] };
  }
  if (rawHash.startsWith("producto/")) {
    const ref = decodeURIComponent(rawHash.slice("producto/".length));
    const found = PRODUCTS.find((p) => p.ref === ref);
    if (found) {
      return { page: "product", product: found };
    }
  }
  const mapped = HASH_TO_PAGE[rawHash];
  return { page: mapped ?? "home", product: PRODUCTS[0] };
}

function shouldShowAdvisoryInitially(): boolean {
  try {
    return window.sessionStorage.getItem(ADVISORY_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function App() {
  const initialRoute = resolveInitialRoute();
  const [page, setPage] = useState<Page>(initialRoute.page);
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialRoute.product);
  const [favorites, setFavorites] = usePersistentState<number[]>(STORAGE_KEYS.favorites, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [advisoryOpen, setAdvisoryOpen] = useState<boolean>(shouldShowAdvisoryInitially);
  const [sizeGuideTab, setSizeGuideTab] = useState<SizeGuideTab>("bracelets");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [initialDesign, setInitialDesign] = useState<number>();

  const orderBag = useOrderBag();

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  const closeAdvisory = useCallback(() => {
    setAdvisoryOpen(false);
    try {
      window.sessionStorage.setItem(ADVISORY_SESSION_KEY, "1");
    } catch {
      /* Ignora si sessionStorage no está disponible. */
    }
  }, []);

  const openSizeGuide = useCallback((tab: SizeGuideTab = "bracelets") => {
    setSizeGuideTab(tab);
    setSizeGuideOpen(true);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveInitialRoute();
      setPage(next.page);
      if (next.page === "product") {
        setSelectedProduct(next.product);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (nextPage: Page) => {
    if (page === "designer" && nextPage !== "designer") {
      setInitialDesign(undefined);
    }
    setPage(nextPage);
    setSearchOpen(false);
    if (nextPage !== "product") {
      const targetHash = `#${PAGE_TO_HASH[nextPage]}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, "", targetHash);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setPage("product");
    setSearchOpen(false);
    const targetHash = `#producto/${encodeURIComponent(product.ref)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleFavorite = (id: number) => {
    const exists = favorites.includes(id);
    setFavorites((prev) => (exists ? prev.filter((item) => item !== id) : [...prev, id]));
    notify(exists ? "Eliminado de favoritos" : "Guardado en favoritos");
  };

  const handleAddProductToOrder = (
    product: Product,
    option?: string,
    quantity = 1,
    imageOverride?: string,
  ) => {
    orderBag.addProduct(product, option, quantity, imageOverride);
    notify(`"${product.name}" añadido a tu bolsa de pedido`);
  };

  const handleAddCustomBracelet = (design: CustomBraceletOrderData) => {
    orderBag.addCustomBracelet(design);
    notify(`Diseño "${design.name}" añadido a tu bolsa de pedido`);
    setBagOpen(true);
  };

  const handleAddAllFavorites = (items: Product[]) => {
    items.forEach((item) => orderBag.addProduct(item));
    notify(`${items.length} piezas añadidas a tu bolsa de pedido`);
    setBagOpen(true);
  };

  return (
    <div className="app-shell">
      <Header
        currentPage={page}
        navigate={navigate}
        favoritesCount={favorites.length}
        bagCount={orderBag.totalUnits}
        openSearch={() => setSearchOpen(true)}
        openBag={() => setBagOpen(true)}
      />

      {page === "home" && (
        <HomePage
          navigate={navigate}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          openProduct={openProduct}
          onAddToOrder={(product) => handleAddProductToOrder(product)}
        />
      )}

      {(page === "catalog" ||
        page === "watches" ||
        page === "bracelets" ||
        page === "accessories") && (
        <CatalogPage
          mode={page === "catalog" ? "all" : page}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          openProduct={openProduct}
          onAddToOrder={(product) => handleAddProductToOrder(product)}
        />
      )}

      {page === "product" && (
        <ProductDetailPage
          key={selectedProduct.id}
          product={selectedProduct}
          favorite={favorites.includes(selectedProduct.id)}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          navigate={navigate}
          openProduct={openProduct}
          openSizeGuide={openSizeGuide}
          onAddToOrder={handleAddProductToOrder}
        />
      )}

      {page === "designer" && (
        <DesignerPage
          initial={initialDesign}
          notify={notify}
          openSizeGuide={openSizeGuide}
          onAddCustomToOrder={handleAddCustomBracelet}
        />
      )}

      {page === "designs" && <DesignsPage navigate={navigate} setInitial={setInitialDesign} />}

      {page === "favorites" && (
        <FavoritesPage
          items={PRODUCTS.filter((p) => favorites.includes(p.id))}
          toggleFavorite={toggleFavorite}
          openProduct={openProduct}
          onAddToOrder={(product) => handleAddProductToOrder(product)}
          onAddAllToOrder={handleAddAllFavorites}
          navigate={navigate}
        />
      )}

      {page === "about" && <AboutPage navigate={navigate} />}
      {page === "faq" && <FaqPage openSizeGuide={openSizeGuide} />}
      {page === "contact" && <ContactPage navigate={navigate} />}

      {page !== "designer" && (
        <Footer navigate={navigate} openSizeGuide={() => openSizeGuide("bracelets")} />
      )}

      {!bagOpen && !searchOpen && !advisoryOpen && !sizeGuideOpen && page !== "designer" && (
        <WhatsAppFloat bagCount={orderBag.totalUnits} onOpenBag={() => setBagOpen(true)} />
      )}

      <MobileBottomNav
        currentPage={page}
        bagCount={orderBag.totalUnits}
        navigate={navigate}
        openBag={() => setBagOpen(true)}
      />

      <AdvisoryModal open={advisoryOpen} onClose={closeAdvisory} />

      <SizeGuideModal
        open={sizeGuideOpen}
        initialTab={sizeGuideTab}
        onClose={() => setSizeGuideOpen(false)}
      />

      <OrderDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={orderBag.items}
        knownSubtotal={orderBag.knownSubtotal}
        hasQuotedItems={orderBag.hasQuotedItems}
        onUpdateQuantity={orderBag.updateQuantity}
        onRemoveItem={orderBag.removeItem}
        onClearBag={orderBag.clearBag}
        navigate={navigate}
        notify={notify}
      />

      {searchOpen && (
        <SearchOverlay
          close={() => setSearchOpen(false)}
          openProduct={openProduct}
          navigate={navigate}
        />
      )}

      <Toast message={toast} />
    </div>
  );
}
