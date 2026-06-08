import { createContext, useContext, useState, useEffect } from "react";

// ── Change these credentials anytime ──────────────────────────────────────────
const ADMIN_EMAIL = "admin@acllogistique.com";
const ADMIN_PASSWORD = "ACL@Admin2000";
// ──────────────────────────────────────────────────────────────────────────────

const AdminContext = createContext();

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem("acl-admin") === "true";
  });

  // Product images: { [productIndex]: base64string }
  const [productImages, setProductImagesState] = useState(() =>
    loadFromStorage("acl-product-images", {}),
  );

  // Company profile PDF: { name, base64 } | null
  const [companyPdf, setCompanyPdfState] = useState(() =>
    loadFromStorage("acl-company-pdf", null),
  );

  // Quotations: array of { id, name, base64, client, description, date }
  const [quotations, setQuotationsState] = useState(() =>
    loadFromStorage("acl-quotations", []),
  );

  // Persist to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("acl-product-images", JSON.stringify(productImages));
  }, [productImages]);

  useEffect(() => {
    if (companyPdf)
      localStorage.setItem("acl-company-pdf", JSON.stringify(companyPdf));
    else localStorage.removeItem("acl-company-pdf");
  }, [companyPdf]);

  useEffect(() => {
    localStorage.setItem("acl-quotations", JSON.stringify(quotations));
  }, [quotations]);

  // ── Auth ────────────────────────────────────────────────────────────────────
  const login = (email, password) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      sessionStorage.setItem("acl-admin", "true");
      setIsAdmin(true);
      return { ok: true };
    }
    return { ok: false, error: "Invalid email or password." };
  };

  const logout = () => {
    sessionStorage.removeItem("acl-admin");
    setIsAdmin(false);
  };

  // ── Product images ──────────────────────────────────────────────────────────
  // Converts file → base64 then stores it
  const saveProductImage = (index, file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProductImagesState((prev) => ({
          ...prev,
          [index]: e.target.result,
        }));
        resolve();
      };
      reader.readAsDataURL(file);
    });

  const removeProductImage = (index) => {
    setProductImagesState((prev) => {
      const next = { ...prev };
      delete next[index];
      return next;
    });
  };

  // ── Company PDF ─────────────────────────────────────────────────────────────
  const saveCompanyPdf = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCompanyPdfState({
          name: file.name,
          size: (file.size / 1024).toFixed(0) + " KB",
          base64: e.target.result,
          date: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        });
        resolve();
      };
      reader.readAsDataURL(file);
    });

  const removeCompanyPdf = () => setCompanyPdfState(null);

  // ── Quotations ──────────────────────────────────────────────────────────────
  const addQuotation = (file, client, description) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setQuotationsState((prev) => [
          {
            id: Date.now(),
            name: file.name,
            size: (file.size / 1024).toFixed(0) + " KB",
            base64: e.target.result,
            client,
            description,
            date: new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
          },
          ...prev,
        ]);
        resolve();
      };
      reader.readAsDataURL(file);
    });

  const removeQuotation = (id) =>
    setQuotationsState((prev) => prev.filter((q) => q.id !== id));

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        login,
        logout,
        productImages,
        saveProductImage,
        removeProductImage,
        companyPdf,
        saveCompanyPdf,
        removeCompanyPdf,
        quotations,
        addQuotation,
        removeQuotation,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
