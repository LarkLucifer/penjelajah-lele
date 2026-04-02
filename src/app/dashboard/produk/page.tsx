"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Loader2,
  Upload,
  ImageIcon,
  X,
  Package,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

type Product = {
  id: string;
  title: string;
  description: string | null;
  price: string | null;
  image_url: string | null;
  created_at: string;
};

const MAX_FILE_SIZE = 2_097_152; // 2MB

export default function ProdukPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [saving, setSaving] = useState(false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const [uploading, setUploading] = useState(false);

  const supabase = createClient();

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setProducts(data);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  function resetForm() {
    setFormTitle("");
    setFormDescription("");
    setFormPrice("");
    setImageFile(null);
    setImagePreview(null);
    setExistingImageUrl(null);
    setImageError("");
  }

  function openCreateForm() {
    setEditingProduct(null);
    resetForm();
    setShowForm(true);
  }

  function openEditForm(product: Product) {
    setEditingProduct(product);
    setFormTitle(product.title);
    setFormDescription(product.description || "");
    setFormPrice(product.price || "");
    setImageFile(null);
    setImagePreview(null);
    setExistingImageUrl(product.image_url);
    setImageError("");
    setShowForm(true);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setImageError("");
    if (!file) { setImageFile(null); setImagePreview(null); return; }
    if (file.size > MAX_FILE_SIZE) {
      setImageError("Ukuran gambar maksimal 2MB");
      setImageFile(null); setImagePreview(null); e.target.value = "";
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function removeSelectedImage() { setImageFile(null); setImagePreview(null); }

  async function uploadImage(file: File): Promise<string | null> {
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
    setUploading(true);
    const { data: uploadData, error } = await supabase.storage
      .from("product-images")
      .upload(fileName, file, { cacheControl: "3600", upsert: false, contentType: file.type });
    if (error) {
      setImageError(`Gagal upload: ${error.message}`);
      setUploading(false);
      return null;
    }
    const { data: urlData } = supabase.storage.from("product-images").getPublicUrl(uploadData.path);
    setUploading(false);
    return urlData.publicUrl;
  }

  async function handleSave() {
    if (!formTitle.trim() || imageError) return;
    setSaving(true);
    let finalImageUrl = existingImageUrl;
    if (imageFile) {
      const uploadedUrl = await uploadImage(imageFile);
      if (!uploadedUrl) { setSaving(false); return; }
      finalImageUrl = uploadedUrl;
    }
    const payload = {
      title: formTitle,
      description: formDescription || null,
      price: formPrice || null,
      image_url: finalImageUrl,
    };
    if (editingProduct) {
      await supabase.from("products").update(payload).eq("id", editingProduct.id);
    } else {
      await supabase.from("products").insert(payload);
    }
    setSaving(false);
    setShowForm(false);
    fetchProducts();
  }

  async function handleDelete(id: string) {
    if (!confirm("Yakin ingin menghapus produk ini?")) return;
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  }

  const isSaving = saving || uploading;

  return (
    <div>
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 tracking-tight">Manajemen Produk</h1>
          <p className="text-[13px] text-zinc-400 mt-0.5">{products.length} produk terdaftar</p>
        </div>
        <button
          onClick={openCreateForm}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm shadow-emerald-500/20"
        >
          <Plus className="w-4 h-4" />
          Tambah Produk
        </button>
      </div>

      {/* ── Form ── */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgb(0,0,0,0.04)] p-6 mb-6">
          <h3 className="text-[15px] font-bold text-zinc-900 mb-4">
            {editingProduct ? "Edit Produk" : "Tambah Produk Baru"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Nama Produk *</label>
              <input value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="Bibit Lele Sangkuriang Premium"
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 placeholder:text-zinc-300" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Harga</label>
              <input value={formPrice} onChange={(e) => setFormPrice(e.target.value)} placeholder="Mulai Rp 150/ekor"
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 placeholder:text-zinc-300" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Deskripsi</label>
              <textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} rows={3} placeholder="Deskripsi produk..."
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 resize-none placeholder:text-zinc-300" />
            </div>
            {/* Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2">Gambar Produk</label>
              {existingImageUrl && !imagePreview && (
                <div className="mb-3 flex items-center gap-3">
                  <img src={existingImageUrl} alt="" className="w-20 h-14 object-cover rounded-lg border border-zinc-100" />
                  <span className="text-[11px] text-zinc-400">Gambar saat ini. Pilih file baru untuk mengganti.</span>
                </div>
              )}
              {imagePreview && (
                <div className="mb-3 flex items-center gap-3">
                  <img src={imagePreview} alt="Preview" className="w-20 h-14 object-cover rounded-lg border border-zinc-100" />
                  <button type="button" onClick={removeSelectedImage} className="flex items-center gap-1 text-[11px] text-red-500 hover:text-red-700">
                    <X className="w-3 h-3" /> Hapus
                  </button>
                </div>
              )}
              <label className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-zinc-200 rounded-xl cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/30 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center shrink-0">
                  {imagePreview ? <ImageIcon className="w-4 h-4 text-emerald-500" /> : <Upload className="w-4 h-4 text-zinc-400" />}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-zinc-600">{imageFile ? imageFile.name : "Pilih gambar"}</p>
                  <p className="text-[10px] text-zinc-400">JPG, PNG, WebP. Maks 2MB.</p>
                </div>
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
              {imageError && <p className="text-[11px] text-red-500 mt-1.5">{imageError}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3 mt-5">
            <button onClick={handleSave} disabled={isSaving || !formTitle.trim() || !!imageError}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-zinc-200 disabled:text-zinc-400 text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl transition-colors">
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {uploading ? "Mengupload..." : saving ? "Menyimpan..." : editingProduct ? "Simpan" : "Tambah"}
            </button>
            <button onClick={() => setShowForm(false)} className="text-[13px] text-zinc-400 hover:text-zinc-600 px-4 py-2.5">Batal</button>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgb(0,0,0,0.04)] overflow-hidden">
        {/* Search */}
        <div className="px-5 py-4 border-b border-zinc-100/80">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-300" />
            <input type="text" placeholder="Cari produk..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-[13px] text-zinc-900 bg-zinc-50/80 border border-zinc-100 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 placeholder:text-zinc-300 transition-all" />
          </div>
        </div>

        {loading ? (
          <div className="px-5 py-16 text-center">
            <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-zinc-300" />
            <p className="text-[13px] text-zinc-400">Memuat data...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center mx-auto mb-3">
              <Package className="w-6 h-6 text-zinc-300" />
            </div>
            <p className="text-[13px] font-medium text-zinc-500 mb-1">
              {search ? "Tidak ada hasil" : "Belum ada produk"}
            </p>
            <p className="text-[12px] text-zinc-400">
              {search ? "Coba kata kunci lain." : 'Klik "Tambah Produk" untuk mulai.'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-100/80">
                    <th className="text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Produk</th>
                    <th className="text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Harga</th>
                    <th className="text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Tanggal</th>
                    <th className="text-right px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product) => (
                    <tr key={product.id} className="border-b border-zinc-50 last:border-none hover:bg-zinc-50/50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {product.image_url ? (
                            <img src={product.image_url} alt="" className="w-10 h-10 rounded-lg object-cover border border-zinc-100 shrink-0" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-100 flex items-center justify-center shrink-0">
                              <ImageIcon className="w-4 h-4 text-zinc-300" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-zinc-900 truncate">{product.title}</p>
                            {product.description && <p className="text-[11px] text-zinc-400 truncate max-w-[260px]">{product.description}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-[13px] text-zinc-600">{product.price || "—"}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-[12px] text-zinc-400">{new Date(product.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEditForm(product)} className="p-2 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(product.id)} className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-zinc-100/80">
              {filtered.map((product) => (
                <div key={product.id} className="px-5 py-4 flex items-center gap-3">
                  {product.image_url ? (
                    <img src={product.image_url} alt="" className="w-12 h-12 rounded-xl object-cover border border-zinc-100 shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0">
                      <ImageIcon className="w-5 h-5 text-zinc-300" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-zinc-900 truncate">{product.title}</p>
                    <p className="text-[12px] text-zinc-400">{product.price || "—"}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => openEditForm(product)} className="p-2 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
