import React , {useState, useEffect} from 'react'
import axios from 'axios'
import { useNavigate , useParams} from 'react-router-dom'


const EditSiswa = () => {
    
        const [nama,setNama]=useState('')
        const [alamat,setAlamat]=useState('')
        const [tanggalLahir,setTanggalLahir]=useState('')
        const [jurusan,setJurusan]=useState('')
        const navigate=useNavigate()
        const {idSiswa}=useParams()



        const updateSiswa=async(e)=>{
            e.preventDefault();

            try {
                await axios.put(`http://localhost:3000/api/siswa/${idSiswa}`, {
                    nama: nama,
                    alamat: alamat,
                    tanggalLahir: tanggalLahir,
                    jurusan: jurusan
                });

                navigate('/');

            } catch (error) {
                console.log(error.response.data);
            }
        }

        useEffect(() => {
        const getSiswaById = async () => {
            const response = await axios.get(
                `http://localhost:3000/api/siswa/${idSiswa}`
            );

            setNama(response.data.nama);
            setAlamat(response.data.alamat);
            setTanggalLahir(
                response.data.tanggalLahir
                    ? String(response.data.tanggalLahir).slice(0, 10)
                    : ''
            );
            setJurusan(response.data.jurusan);
        };

        getSiswaById();
        }, [idSiswa]);

    
    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-10">
            <div className="mx-auto max-w-2xl">

                <form
                    onSubmit={updateSiswa}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                    <div className="border-b border-slate-200 px-6 py-5">
                        <div className="text-2xl font-bold text-slate-800">
                            Edit Siswa
                        </div>
                        <p className="mt-2 text-sm text-slate-500">
                            Perbarui informasi data siswa.
                        </p>
                    </div>

                    <div className="space-y-5 p-6">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Nama Siswa
                            </label>
                            <input
                                type="text"
                                value={nama}
                                onChange={(e)=> setNama(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Alamat Siswa
                            </label>
                            <input
                                type="text"
                                value={alamat}
                                onChange={(e)=> setAlamat(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Tanggal Lahir Siswa
                            </label>
                            <input
                                type="date"
                                value={tanggalLahir}
                                onChange={(e)=> setTanggalLahir(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Jurusan Siswa
                            </label>
                            <input
                                type="text"
                                value={jurusan}
                                onChange={(e)=> setJurusan(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="flex justify-end border-t border-slate-100 pt-5">
                            <button
                                type="submit"
                                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-95"
                            >
                                Update Siswa
                            </button>
                        </div>

                    </div>
                </form>

            </div>
        </div>
    )
}

export default EditSiswa