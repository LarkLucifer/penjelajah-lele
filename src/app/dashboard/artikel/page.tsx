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
  FileText,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  status: "draft" | "published";
  created_at: string;
};

const MAX_FILE_SIZE = 2_097_152; // 2MB

export default function ArtikelPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formStatus, setFormStatus] = useState<"draft" | "published">("draft");
  const [saving, setSaving] = useState(false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const [uploading, setUploading] = useState(false);

  const supabase = createClient();

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setArticles(data);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  function generateSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
  }

  function resetForm() {
    setFormTitle(""); setFormSlug(""); setFormExcerpt(""); setFormContent("");
    setFormStatus("draft"); setImageFile(null); setImagePreview(null);
    setExistingImageUrl(null); setImageError("");
  }

  function openCreateForm() { setEditingArticle(null); resetForm(); setShowForm(true); }

  function openEditForm(article: Article) {
    setEditingArticle(article);
    setFormTitle(article.title); setFormSlug(article.slug);
    setFormExcerpt(article.excerpt || ""); setFormContent(article.content || "");
    setFormStatus(article.status); setImageFile(null); setImagePreview(null);
    setExistingImageUrl(article.image_url); setImageError("");
    setShowForm(true);
  }

  function handleTitleChange(value: string) {
    setFormTitle(value);
    if (!editingArticle) setFormSlug(generateSlug(value));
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
      .from("article-images")
      .upload(fileName, file, { cacheControl: "3600", upsert: false, contentType: file.type });
    if (error) {
      setImageError(`Gagal upload: ${error.message}`);
      setUploading(false);
      return null;
    }
    const { data: urlData } = supabase.storage.from("article-images").getPublicUrl(uploadData.path);
    setUploading(false);
    return urlData.publicUrl;
  }

  async function handleSave() {
    if (!formTitle.trim() || !formSlug.trim() || imageError) return;
    setSaving(true);
    let finalImageUrl = existingImageUrl;
    if (imageFile) {
      const uploadedUrl = await uploadImage(imageFile);
      if (!uploadedUrl) { setSaving(false); return; }
      finalImageUrl = uploadedUrl;
    }
    const payload = {
      title: formTitle, slug: formSlug,
      excerpt: formExcerpt || null, content: formContent || null,
      image_url: finalImageUrl, status: formStatus,
    };
    if (editingArticle) {
      await supabase.from("articles").update(payload).eq("id", editingArticle.id);
    } else {
      await supabase.from("articles").insert(payload);
    }
    setSaving(false);
    setShowForm(false);
    fetchArticles();
  }

  async function handleDelete(id: string) {
    if (!confirm("Yakin ingin menghapus artikel ini?")) return;
    await supabase.from("articles").delete().eq("id", id);
    fetchArticles();
  }

  const isSaving = saving || uploading;

  return (
    <div>
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 tracking-tight">Manajemen Artikel</h1>
          <p className="text-[13px] text-zinc-400 mt-0.5">{articles.length} artikel terdaftar</p>
        </div>
        <button onClick={openCreateForm}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm shadow-emerald-500/20">
          <Plus className="w-4 h-4" />
          Tambah Artikel
        </button>
      </div>

      {/* ── Form ── */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgb(0,0,0,0.04)] p-6 mb-6">
          <h3 className="text-[15px] font-bold text-zinc-900 mb-4">
            {editingArticle ? "Edit Artikel" : "Tambah Artikel Baru"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Judul *</label>
              <input value={formTitle} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Cara Menjaga Kualitas Air Kolam"
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 placeholder:text-zinc-300" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Slug *</label>
              <input value={formSlug} onChange={(e) => setFormSlug(e.target.value)} placeholder="cara-menjaga-kualitas-air"
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 font-mono text-[12px] placeholder:text-zinc-300" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Ringkasan</label>
              <textarea value={formExcerpt} onChange={(e) => setFormExcerpt(e.target.value)} rows={2} placeholder="Ringkasan singkat artikel..."
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 resize-none placeholder:text-zinc-300" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Konten</label>
              <textarea value={formContent} onChange={(e) => setFormContent(e.target.value)} rows={8} placeholder="Tulis konten artikel di sini..."
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300 resize-none placeholder:text-zinc-300" />
            </div>
            {/* Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2">Gambar Artikel</label>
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
            <div>
              <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Status</label>
              <select value={formStatus} onChange={(e) => setFormStatus(e.target.value as "draft" | "published")}
                className="w-full px-3.5 py-2.5 text-[13px] text-zinc-900 border border-zinc-200 rounded-xl bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300">
                <option value="draft">Draf</option>
                <option value="published">Terbit</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-5">
            <button onClick={handleSave} disabled={isSaving || !formTitle.trim() || !formSlug.trim() || !!imageError}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-zinc-200 disabled:text-zinc-400 text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl transition-colors">
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {uploading ? "Mengupload..." : saving ? "Menyimpan..." : editingArticle ? "Simpan" : "Tambah"}
            </button>
            <button onClick={() => setShowForm(false)} className="text-[13px] text-zinc-400 hover:text-zinc-600 px-4 py-2.5">Batal</button>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgb(0,0,0,0.04)] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100/80">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-300" />
            <input type="text" placeholder="Cari artikel..." value={search} onChange={(e) => setSearch(e.target.value)}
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
              <FileText className="w-6 h-6 text-zinc-300" />
            </div>
            <p className="text-[13px] font-medium text-zinc-500 mb-1">
              {search ? "Tidak ada hasil" : "Belum ada artikel"}
            </p>
            <p className="text-[12px] text-zinc-400">
              {search ? "Coba kata kunci lain." : 'Klik "Tambah Artikel" untuk mulai.'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-100/80">
                    <th className="text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Artikel</th>
                    <th className="text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Status</th>
                    <th className="text-left px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Tanggal</th>
                    <th className="text-right px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((article) => (
                    <tr key={article.id} className="border-b border-zinc-50 last:border-none hover:bg-zinc-50/50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {article.image_url ? (
                            <img src={article.image_url} alt="" className="w-10 h-10 rounded-lg object-cover border border-zinc-100 shrink-0" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-100 flex items-center justify-center shrink-0">
                              <ImageIcon className="w-4 h-4 text-zinc-300" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-zinc-900 truncate">{article.title}</p>
                            {article.excerpt && <p className="text-[11px] text-zinc-400 truncate max-w-[280px]">{article.excerpt}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                          article.status === "published"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${article.status === "published" ? "bg-emerald-400" : "bg-amber-400"}`} />
                          {article.status === "published" ? "Terbit" : "Draf"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-[12px] text-zinc-400">{new Date(article.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEditForm(article)} className="p-2 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(article.id)} className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors">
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
              {filtered.map((article) => (
                <div key={article.id} className="px-5 py-4 flex items-center gap-3">
                  {article.image_url ? (
                    <img src={article.image_url} alt="" className="w-12 h-12 rounded-xl object-cover border border-zinc-100 shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0">
                      <ImageIcon className="w-5 h-5 text-zinc-300" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-zinc-900 truncate">{article.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        article.status === "published" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                      }`}>
                        {article.status === "published" ? "Terbit" : "Draf"}
                      </span>
                      <span className="text-[11px] text-zinc-400">{new Date(article.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => openEditForm(article)} className="p-2 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(article.id)} className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50">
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
