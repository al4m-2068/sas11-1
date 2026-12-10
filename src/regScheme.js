import z from "zod";

export const regScheme = z.object({
  nama: z.string()
    .min(3, "Nama minimal 3 karakter"),
  nis: z.string()
    .min(3, 'NIS minimal 3 angka'),
  umur: z.coerce.number()
    .min(15, "Anda harus berusia minimal 15 tahun.")
    .max(20, "Usia maksimal 20 tahun."),
  gender: z.enum(["lk", "pr"], { 
    error: "Jenis kelamin harus dipilih."
  }),
  bSertifikasi: z.enum(["Frontend Web", "Backend API", "UI/UX Design"], {
    error: "Bidang sertifikasi harus dipilih."
  }),
  toolStack: z.array(z.string())
    .min(1, {
      error: "Pilih minimal 1!"
    }
  ),
  sdk: z.boolean().refine(val => val === true, {
    error: "Anda harus menyetujui syarat dan ketentuan."
  })
})