"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/utils/supabase/client";
import { Loader2, Eye, EyeOff } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginForm) {
    setIsLoading(true);
    setServerError("");

    const supabase = createClient();
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    console.log("SUPABASE LOGIN RESULT:", { data: authData, error });

    if (error) {
      setServerError(error.message);
      setIsLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-100 min-h-screen px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {/* Branding */}
          <div className="text-center mb-8">
            <img
              src="/images/logo.jpg"
              alt="Penjelajah Lele"
              className="w-16 h-16 mx-auto rounded-full mb-4 shadow-sm object-cover"
            />
            <h1 className="text-xl font-light text-zinc-800 tracking-tight">
              Akses Karyawan
            </h1>
            <p className="text-xs text-zinc-400 mt-1 font-light">
              Masuk ke Dashboard Admin
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Server Error */}
            {serverError && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-xs rounded-xl px-4 py-3 font-light">
                {serverError}
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-zinc-500 mb-1.5 tracking-wide"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Masukkan Email Anda"
                {...register("email")}
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-zinc-50 placeholder:text-zinc-300 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? "border-red-200 focus:ring-red-100"
                    : "border-zinc-200 focus:ring-emerald-100 focus:border-emerald-400"
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-red-400 mt-1 font-light">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-medium text-zinc-500 mb-1.5 tracking-wide"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder=""
                  {...register("password")}
                  className={`w-full px-4 py-3 rounded-xl border text-sm bg-zinc-50 placeholder:text-zinc-300 focus:bg-white focus:outline-none focus:ring-2 transition-all pr-12 ${
                    errors.password
                      ? "border-red-200 focus:ring-red-100"
                      : "border-zinc-200 focus:ring-emerald-100 focus:border-emerald-400"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-zinc-500 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-[11px] text-red-400 mt-1 font-light">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white font-medium py-3 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-sm mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Memproses...
                </>
              ) : (
                "Masuk"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[10px] text-zinc-300 mt-6 font-light tracking-wide">
          &copy; {new Date().getFullYear()} Penjelajah Lele Nusantara
        </p>
      </div>
    </div>
  );
}
