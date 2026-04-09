import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Edit2,
  Loader2,
  Package,
  PackageOpen,
  Plus,
  Save,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { Category } from "../backend.d";
import type { Order, Product } from "../backend.d";
import { useActor } from "../hooks/useBackendActor";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function centsFromDollars(dollars: string): bigint {
  const n = Number.parseFloat(dollars);
  if (!Number.isFinite(n) || n < 0) return BigInt(0);
  return BigInt(Math.round(n * 100));
}

const CATEGORY_LABELS: Record<Category, string> = {
  [Category.ranks]: "Ranks",
  [Category.cosmetics]: "Cosmetics",
  [Category.crates]: "Crates",
  [Category.coins]: "Coins",
};

const EMPTY_FORM = {
  name: "",
  description: "",
  priceInDollars: "",
  category: Category.ranks as Category,
  imageUrl: "",
  isActive: true,
};

// ─── Image Upload ─────────────────────────────────────────────────────────────

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

function ImageUpload({ value, onChange }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = async (file: File) => {
    setUploading(true);
    setProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob =
        ExternalBlob.fromBytes(bytes).withUploadProgress(setProgress);
      const directUrl = blob.getDirectURL();
      onChange(directUrl);
      toast.success("Image uploaded.");
    } catch {
      toast.error("Upload failed. Try pasting a URL instead.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        data-ocid="image-upload-zone"
        onClick={() => fileInputRef.current?.click()}
        className="w-full border-2 border-dashed border-border rounded-none p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/60 transition-smooth min-h-[100px] justify-center"
      >
        {value ? (
          <img
            src={value}
            alt="Preview"
            className="h-28 w-full object-contain"
          />
        ) : (
          <>
            <Upload className="w-7 h-7 text-muted-foreground" />
            <p className="text-muted-foreground text-xs font-display tracking-wider uppercase">
              Click to upload image
            </p>
          </>
        )}
        {uploading && (
          <div className="w-full bg-muted rounded-full h-1 mt-1">
            <div
              className="bg-primary h-1 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </button>
      <div className="flex gap-2">
        <Input
          placeholder="Or paste image URL"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="rounded-none text-xs"
          data-ocid="admin-product-image-input"
        />
        {value && (
          <Button
            variant="outline"
            size="icon"
            className="rounded-none flex-shrink-0"
            onClick={() => onChange("")}
            aria-label="Clear image"
          >
            <X className="w-3 h-3" />
          </Button>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />
    </div>
  );
}

// ─── Product Form ─────────────────────────────────────────────────────────────

interface ProductFormProps {
  editProduct: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

function ProductForm({ editProduct, onSuccess, onCancel }: ProductFormProps) {
  const { actor } = useActor();
  const qc = useQueryClient();
  const [form, setForm] = useState({ ...EMPTY_FORM });

  useEffect(() => {
    if (editProduct) {
      setForm({
        name: editProduct.name,
        description: editProduct.description,
        priceInDollars: (Number(editProduct.priceInCents) / 100).toFixed(2),
        category: editProduct.category,
        imageUrl: editProduct.imageUrl,
        isActive: editProduct.isActive,
      });
    } else {
      setForm({ ...EMPTY_FORM });
    }
  }, [editProduct]);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      const product: Product = {
        id: editProduct?.id ?? crypto.randomUUID(),
        name: form.name,
        description: form.description,
        priceInCents: centsFromDollars(form.priceInDollars),
        category: form.category,
        imageUrl: form.imageUrl,
        isActive: form.isActive,
      };
      if (editProduct) {
        await actor.adminUpdateProduct(product);
      } else {
        await actor.adminAddProduct(product);
      }
    },
    onSuccess: () => {
      toast.success(editProduct ? "Product updated!" : "Product created!");
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      onSuccess();
    },
    onError: () => toast.error("Failed to save product."),
  });

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.priceInDollars) {
      toast.error("Name and price are required.");
      return;
    }
    mutation.mutate();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card-minecraft p-6 mb-6 border-primary/40 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-sm tracking-widest uppercase text-foreground">
          {editProduct ? `Edit: ${editProduct.name}` : "New Product"}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="text-muted-foreground hover:text-foreground"
          aria-label="Close form"
        >
          <X size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label className="font-display font-bold text-xs uppercase tracking-wider">
            Name *
          </Label>
          <Input
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className="rounded-none"
            placeholder="VIP Rank"
            data-ocid="admin-product-name-input"
          />
        </div>
        <div className="space-y-1">
          <Label className="font-display font-bold text-xs uppercase tracking-wider">
            Price (USD) *
          </Label>
          <Input
            type="number"
            min="0"
            step="0.01"
            value={form.priceInDollars}
            onChange={(e) => set("priceInDollars", e.target.value)}
            className="rounded-none"
            placeholder="15.00"
            data-ocid="admin-product-price-input"
          />
        </div>
        <div className="space-y-1">
          <Label className="font-display font-bold text-xs uppercase tracking-wider">
            Category *
          </Label>
          <Select
            value={form.category}
            onValueChange={(v) => set("category", v as Category)}
          >
            <SelectTrigger
              className="rounded-none"
              data-ocid="admin-product-category-select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(Category).map((c) => (
                <SelectItem key={c} value={c}>
                  {CATEGORY_LABELS[c]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label className="font-display font-bold text-xs uppercase tracking-wider">
            Description
          </Label>
          <Textarea
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            className="rounded-none resize-none"
            rows={3}
            data-ocid="admin-product-desc-input"
          />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label className="font-display font-bold text-xs uppercase tracking-wider">
            Product Image
          </Label>
          <ImageUpload
            value={form.imageUrl}
            onChange={(url) => set("imageUrl", url)}
          />
        </div>
        <div className="sm:col-span-2 flex items-center gap-3">
          <input
            type="checkbox"
            id="is-active"
            checked={form.isActive}
            onChange={(e) => set("isActive", e.target.checked)}
            className="w-4 h-4 accent-primary"
            data-ocid="admin-product-active-toggle"
          />
          <Label
            htmlFor="is-active"
            className="font-body text-sm cursor-pointer"
          >
            Active (visible in store)
          </Label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="btn-primary-minecraft gap-2 rounded-none text-sm"
          data-ocid="admin-save-product-btn"
        >
          {mutation.isPending ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Save size={14} />
          )}
          {editProduct ? "SAVE CHANGES" : "CREATE PRODUCT"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="rounded-none border-border"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Delete Dialog ────────────────────────────────────────────────────────────

interface DeleteDialogProps {
  product: Product | null;
  onClose: () => void;
}

function DeleteDialog({ product, onClose }: DeleteDialogProps) {
  const { actor } = useActor();
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("No actor");
      await actor.adminDeleteProduct(id);
    },
    onSuccess: () => {
      toast.success("Product deleted.");
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      onClose();
    },
    onError: () => toast.error("Failed to delete product."),
  });

  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-card border-border rounded-none max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-base tracking-wide flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-5 h-5" />
            Delete Product
          </DialogTitle>
          <DialogDescription className="pt-1">
            Are you sure you want to delete{" "}
            <span className="text-foreground font-semibold">
              {product?.name}
            </span>
            ? This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 mt-2">
          <Button variant="outline" onClick={onClose} className="rounded-none">
            Cancel
          </Button>
          <Button
            variant="destructive"
            data-ocid="admin-delete-confirm-btn"
            disabled={mutation.isPending}
            className="rounded-none gap-2"
            onClick={() => product && mutation.mutate(product.id)}
          >
            {mutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Products Tab ─────────────────────────────────────────────────────────────

function ProductsTab() {
  const { actor, isFetching } = useActor();
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["admin-products"],
    queryFn: async () => (actor ? actor.getProducts() : []),
    enabled: !!actor && !isFetching,
  });

  const openCreate = () => {
    setEditProduct(null);
    setShowForm(true);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditProduct(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-muted-foreground text-xs font-display tracking-wider uppercase">
          {products.length} product{products.length !== 1 ? "s" : ""}
        </p>
        <Button
          onClick={openCreate}
          className="btn-primary-minecraft gap-2 rounded-none text-sm"
          data-ocid="admin-add-product-btn"
        >
          <Plus size={14} /> ADD PRODUCT
        </Button>
      </div>

      {(showForm || editProduct) && (
        <ProductForm
          editProduct={editProduct}
          onSuccess={closeForm}
          onCancel={closeForm}
        />
      )}

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 w-full rounded-none" />
          ))}
        </div>
      ) : products.length === 0 && !showForm ? (
        <div
          className="text-center py-16 border border-dashed border-border"
          data-ocid="admin-products-empty"
        >
          <PackageOpen
            size={32}
            className="text-muted-foreground mx-auto mb-3"
          />
          <p className="text-muted-foreground font-body text-sm mb-4">
            No products yet. Add your first product.
          </p>
          <Button
            className="btn-primary-minecraft gap-2 rounded-none"
            onClick={openCreate}
          >
            <Plus size={14} /> ADD PRODUCT
          </Button>
        </div>
      ) : products.length > 0 ? (
        <div className="overflow-x-auto border border-border rounded-none">
          <table className="w-full text-sm" data-ocid="admin-products-table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Product", "Category", "Price", "Status", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left py-3 px-4 font-display font-bold text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-border hover:bg-muted/20 transition-smooth"
                  data-ocid="admin-product-row"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3 min-w-0">
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-10 h-10 object-cover border border-border flex-shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-muted border border-border flex items-center justify-center flex-shrink-0">
                          <Package
                            size={16}
                            className="text-muted-foreground"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-display font-bold text-xs tracking-wider uppercase text-foreground truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge className="font-display font-bold text-[10px] tracking-wider uppercase rounded-none border bg-primary/10 text-primary border-primary/30">
                      {CATEGORY_LABELS[p.category] ?? p.category}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 font-display font-black text-accent text-sm">
                    {formatPrice(p.priceInCents)}
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      className={`font-display font-bold text-[10px] tracking-wider uppercase rounded-none border ${
                        p.isActive
                          ? "bg-primary/10 text-primary border-primary/30"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {p.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="text-muted-foreground hover:text-primary transition-smooth p-1"
                        aria-label="Edit product"
                        data-ocid="admin-edit-product-btn"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteProduct(p)}
                        className="text-muted-foreground hover:text-destructive transition-smooth p-1"
                        aria-label="Delete product"
                        data-ocid="admin-delete-product-btn"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <DeleteDialog
        product={deleteProduct}
        onClose={() => setDeleteProduct(null)}
      />
    </div>
  );
}

// ─── Orders Tab ───────────────────────────────────────────────────────────────

function OrdersTab() {
  const { actor, isFetching } = useActor();

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ["admin-orders"],
    queryFn: async () => (actor ? actor.adminListOrders() : []),
    enabled: !!actor && !isFetching,
  });

  const sorted = [...orders].sort((a, b) => Number(b.createdAt - a.createdAt));

  return (
    <div>
      <p className="text-muted-foreground text-xs font-display tracking-wider uppercase mb-4">
        {sorted.length} order{sorted.length !== 1 ? "s" : ""}
      </p>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 w-full rounded-none" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div
          className="text-center py-16 border border-dashed border-border"
          data-ocid="admin-orders-empty"
        >
          <PackageOpen
            size={32}
            className="text-muted-foreground mx-auto mb-3"
          />
          <p className="text-muted-foreground font-body text-sm">
            No orders yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-border rounded-none">
          <table
            className="w-full text-sm min-w-[640px]"
            data-ocid="admin-orders-table"
          >
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {[
                  "Order ID",
                  "Username",
                  "Items",
                  "Total",
                  "Date",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left py-3 px-4 font-display font-bold text-xs tracking-widest uppercase text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((o) => {
                const statusStr =
                  typeof o.status === "string"
                    ? o.status
                    : ((o.status as { __kind__: string }).__kind__ ??
                      "pending");
                const totalItems = o.items.reduce(
                  (sum, i) => sum + Number(i.quantity),
                  0,
                );
                const date = new Date(Number(o.createdAt) / 1_000_000);

                return (
                  <tr
                    key={o.id}
                    className="border-b border-border hover:bg-muted/20 transition-smooth"
                    data-ocid="admin-order-row"
                  >
                    <td className="py-3 px-4 font-mono text-xs text-muted-foreground max-w-[120px]">
                      <span title={o.id} className="block truncate">
                        {o.id.length > 14 ? `${o.id.slice(0, 14)}…` : o.id}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-display font-bold text-xs text-primary">
                      {o.minecraftUsername}
                    </td>
                    <td className="py-3 px-4 text-xs text-muted-foreground text-right">
                      {totalItems}
                    </td>
                    <td className="py-3 px-4 font-display font-black text-accent text-sm">
                      {formatPrice(o.totalInCents)}
                    </td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">
                      {date.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        className={`font-display font-bold text-[10px] tracking-wider uppercase rounded-none border ${
                          statusStr === "completed"
                            ? "bg-primary/10 text-primary border-primary/30"
                            : statusStr === "failed"
                              ? "bg-destructive/10 text-destructive border-destructive/30"
                              : "bg-accent/10 text-accent-foreground border-accent/40"
                        }`}
                      >
                        {statusStr}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Admin Login Screen ───────────────────────────────────────────────────────

function AdminLoginScreen() {
  const { login } = useInternetIdentity();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await login();
    } catch {
      toast.error("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center gap-8 px-4"
      data-ocid="admin-login-screen"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-20 h-20 bg-primary/10 border border-primary/30 flex items-center justify-center">
          <ShieldCheck className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-display-xl text-foreground">Admin Access</h1>
        <p className="text-muted-foreground max-w-sm font-body">
          Authenticate with Internet Identity to manage NEXON SMP Store.
        </p>
      </div>
      <Button
        data-ocid="admin-login-btn"
        className="btn-primary-minecraft rounded-none min-w-48 gap-2"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Connecting…
          </>
        ) : (
          <>
            <ShieldCheck className="w-4 h-4" /> Login with Internet Identity
          </>
        )}
      </Button>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────

export function Admin() {
  const { identity, loginStatus } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  const isAuthenticated = !!identity;
  const isLoginPending = loginStatus === "logging-in";

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .isCallerAdmin()
      .then(setIsAdmin)
      .catch(() => setIsAdmin(false));
  }, [actor, isFetching]);

  // Not logged in
  if (!isAuthenticated && !isLoginPending) {
    return <AdminLoginScreen />;
  }

  // Auth loading
  if (isLoginPending || (isAuthenticated && isAdmin === null)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Logged in but not admin
  if (isAdmin === false) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-24 text-center"
        data-ocid="admin-access-denied"
      >
        <ShieldAlert size={48} className="text-destructive mx-auto mb-4" />
        <h2 className="font-display font-bold text-2xl uppercase tracking-wider text-foreground mb-3">
          Access Denied
        </h2>
        <p className="text-muted-foreground font-body mb-6">
          You do not have admin privileges to access this page.
        </p>
        <Button asChild className="btn-accent-minecraft rounded-none gap-2">
          <Link to="/">Back to Store</Link>
        </Button>
      </div>
    );
  }

  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="admin-dashboard"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 border border-primary/30 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-black text-3xl tracking-tight uppercase text-foreground">
              Admin Panel
            </h1>
            <p className="text-muted-foreground text-xs font-body">
              NEXON SMP Store Management
            </p>
          </div>
        </div>
        <Link
          to="/"
          className="text-xs font-display font-bold tracking-wider uppercase text-muted-foreground hover:text-primary transition-smooth"
        >
          ← Back to Store
        </Link>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="products" className="w-full">
        <TabsList
          data-ocid="admin-tabs"
          className="bg-muted/40 border border-border rounded-none h-auto p-0 gap-0 mb-6"
        >
          <TabsTrigger
            value="products"
            data-ocid="admin-tab-products"
            className="font-display font-bold text-xs uppercase tracking-widest rounded-none px-8 py-3 border-r border-border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2"
          >
            <Package size={14} /> Products
          </TabsTrigger>
          <TabsTrigger
            value="orders"
            data-ocid="admin-tab-orders"
            className="font-display font-bold text-xs uppercase tracking-widest rounded-none px-8 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2"
          >
            <PackageOpen size={14} /> Orders
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <ProductsTab />
        </TabsContent>
        <TabsContent value="orders">
          <OrdersTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
