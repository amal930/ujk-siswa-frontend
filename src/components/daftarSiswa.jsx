import React from 'react'
import {Link} from "react-router-dom"
import axios from "axios"
import useSWR, {useSWRConfig} from "swr"

const fetcher=async()=>{
    const response = await axios.get('http://localhost:3000/api/siswa', 
        {
            headers:{Accept:'Application/json'}
        }
    )
    return response.data
}

const DaftarSiswa = () => {
    const {mutate}=useSWRConfig()
    const {data,error}=useSWR('http://localhost:3000/api/siswa', fetcher)
    if(error) return <h1> Gagal Memuat  Data</h1>
    if(!data) return <h1>Loading....</h1> 

    const deleteSiswa=async(id)=>{
        if(window.confirm("Apakah anda yakin ingin menghapus data siswa ini?")){
            await axios.delete(`http://localhost:3000/api/siswa/${id}`)
            mutate('http://localhost:3000/api/siswa')
        }
    }


    
    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Daftar Siswa
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Kelola data siswa dengan mudah.
                        </p>
                    </div>

                    <Link
                        to="/tambah"
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
                    >
                        + Tambah Siswa
                    </Link>
                </div>

                {/* Tabel */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b border-slate-200 px-6 py-5">
                        <h2 className="text-lg font-semibold text-slate-800">
                            Data Siswa
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Berikut daftar seluruh siswa.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                                <tr>
                                    <th className="px-6 py-4">Kode Siswa</th>
                                    <th className="px-6 py-4">Nama Siswa</th>
                                    <th className="px-6 py-4">Alamat</th>
                                    <th className="px-6 py-4">Tanggal Lahir</th>
                                    <th className="px-6 py-4">Jurusan</th>
                                    <th className="px-6 py-4 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {data && data.map((siswa, idx) => (
                                    <tr
                                        key={siswa.idSiswa}
                                        className="transition hover:bg-blue-50/50"
                                    >
                                        <td className="px-6 py-4 font-medium text-slate-500">
                                            {idx + 1}
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-800">
                                            {siswa.nama}
                                        </td>

                                        <td className="px-6 py-4 text-slate-600">
                                            {siswa.alamat}
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                                            {String(siswa.tanggalLahir).slice(0, 10)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                                {siswa.jurusan}
                                            </span>
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <Link
                                                    to={`/edit/${siswa.idSiswa}`}
                                                    className="rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-200"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => deleteSiswa(siswa.idSiswa)}
                                                    className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {(!data || data.length === 0) && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-6 py-12 text-center text-slate-400"
                                        >
                                            Belum ada data siswa.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t border-slate-200 bg-slate-50 px-6 py-4">
                        <p className="text-sm text-slate-500">
                            Total siswa: <span className="font-bold text-slate-800">
                                {data ? data.length : 0}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
  
}

export default DaftarSiswa