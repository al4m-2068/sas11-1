import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { regScheme } from "../regScheme"
import { useState } from "react"

function RegisterForm() {
  const [submission, setSubmission] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isValid,
    }
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      nama: '',
      nis: '',
      umur: null,
      gender: '',
      bSertifikasi: '',
      toolStack: [],
      sdk: false,
    },
    resolver: zodResolver(regScheme)
  })

  function submittedForm(val) {
    setSubmission(val)
  }

  return (
    <div className="flex flex-col text-start w-md my-auto">
      {!submission ? (
        <form onSubmit={handleSubmit(submittedForm)} className="flex flex-col gap-4 px-6 py-4">
          <label htmlFor="nama" className="flex flex-col">
            Nama Lengkap
            <input type="text" id="nama" className="border-2 border-blue-400" {...register('nama')} />
            {errors.nama && <p className="text-red-600">{errors.nama.message}</p>}
          </label>
          <label htmlFor="nis" className="flex flex-col">
            NIS
            <input type="number" inputMode="numeric" id="nis" className="border-2 border-blue-400" {...register('nis')} />
            {errors.nis && <p className="text-red-600">{errors.nis.message}</p>}
          </label>
          <label htmlFor="umur" className="flex flex-col">
            Umur
            <input type="number" inputMode="numeric" id="umur" className="border-2 border-blue-400" {...register('umur')} />
            {errors.umur && <p className="text-red-600">{errors.umur.message}</p>}
          </label>
          <div>
            <p className="font-bold">Jenis Kelamin</p>
            <div className="grid grid-cols-2">
              <label htmlFor="lk">
                Laki-laki
                <input type="radio" id="lk" value='lk' {...register('gender')} />
              </label>
              <label htmlFor="pr">
                Perempuan
                <input type="radio" id="pr" value='pr' {...register('gender')} />
              </label>
            </div>
            {errors.gender && <p className="text-red-600">{errors.gender.message}</p>}
          </div>
          <div>
            <p className="font-bold">Bidang Sertifikasi</p>
            <select {...register('bSertifikasi')} className="border-2 border-blue-400">
              <option value="">Pilih Bidang</option>
              <option value="Frontend Web">Frontend Web</option>
              <option value="Backend API">Backend API</option>
              <option value="UI/UX Design">UI/UX Design</option>
            </select>
            {errors.bSertifikasi && <p className="text-red-600">{errors.bSertifikasi.message}</p>}
          </div>
          <div>
            <p className="font-bold">Tools yang Dikuasai</p>
            <div className="grid grid-cols-2">
              <label htmlFor="vscode">
                VS Code
                <input type="checkbox" id="vscode" value='VS Code' {...register('toolStack')} />
              </label>
              <label htmlFor="gitandgithub">
                Git/GitHub
                <input type="checkbox" id="gitandgithub" value='Git/GitHub' {...register('toolStack')} />
              </label>
              <label htmlFor="figma">
                Figma
                <input type="checkbox" id="figma" value='Figma' {...register('toolStack')} />
              </label>
              <label htmlFor="postman">
                Postman
                <input type="checkbox" id="postman" value='Postman' {...register('toolStack')} />
              </label>
            </div>
            {errors.toolStack && <p className="text-red-600">{errors.toolStack.message}</p>}
          </div>
          <label htmlFor="sdk">
            Saya setuju dengan syarat & ketentuan yang berlaku
            <input type="checkbox" id="sdk" {...register('sdk')} />
            {errors.sdk && <p className="text-red-600">{errors.sdk.message}</p>}
          </label>
          {isValid === true && <button className="px-8 py-4 border-2 border-blue-400">Kirim Formulir</button>}
        </form>
      ) : (
        <div className="flex flex-col gap-6">
          <h1>Terima Kasih, formulir anda telah terkirim!</h1>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <h1 className="font-bold">Nama</h1>
              <p>{submission.nama}</p>
            </div>
            <div>
              <h1 className="font-bold">NIS</h1>
              <p>{submission.nis}</p>
            </div>
            <div>
              <h1 className="font-bold">Umur</h1>
              <p>{submission.umur}</p>
            </div>
            <div>
              <h1 className="font-bold">Jenis Kelamin</h1>
              <p>{submission.gender}</p>
            </div>
            <div>
              <h1 className="font-bold">Bidang Sertifikasi</h1>
              <p>{submission.bSertifikasi}</p>
            </div>
            <div>
              <h1 className="font-bold">Tools yang Dikuasai</h1>
              <p>{submission.toolStack.join(", ")}</p>
            </div>
          </div>
          <button onClick={() => {
            setSubmission(null);
            reset()
          }} type="button" className="px-8 py-4 border-2 border-blue-400">
            Kirim Formulir Baru
          </button>
        </div>
      )}
    </div>
  )
}

export default RegisterForm