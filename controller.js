import bcrypt from "bcrypt";
// mengimport data dari data.js
import {data} from "./data.js";
// mengimport respon dari response.js
import { successRes, errorRes } from "./response.js";

// untuk mengatur tingkat kesulitan saat mengacak password
const SALT_ROUNDS = 10;

// GET mengambil semua data
export function ambilData(req, res) {
    return successRes(res, 200, "Data berhasil di ambil", data);
}

// POST nambahin data baru sama sekalian ngehash password
export async function buatData(req, res) {
    try {
        const { nama, email, password, ...rest } = req.body;

        if (!nama || !email || !password) {
            return errorRes(res, 400, "nama, email, dan password wajib diisi");
        }

        const emailTersedia = data.some((item) => item.email === email);
        if (emailTersedia) {
            return errorRes(res, 409, "Email sudah terdaftar");
        };

        const hashPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const newItem = {
            id: data.length > 0 ? data[data.length - 1].id + 1 : 1,
            nama,
            email,
            password: hashPassword,
            ...rest
        };

        data.push(newItem);
        return successRes(res, 201, "Data berhasil di tambahkan", newItem);
    } catch (err) {
        return errorRes(res, 500, "Terjadi kesalahan server", err.message);
    };
};

// PUT ngeupdate data berdasarkan id + hash ulang password jika ikut diubah
export async function perbaruiData(req, res) {
    try {
        const id = Number(req.params.id);
        const index = data.findIndex((item) => item.id === id);

        if (index === -1) {
            return errorRes(res, 404, "Data tidak ditemukan");
        };

        const { password, ...rest} = req.body;
        let perbaruiPassword = data[index].password;

        if (password) {
            perbaruiPassword = await bcrypt.hash(password, SALT_ROUNDS);
        };

        data[index] = {
            ...data[index],
            ...rest,
            password: perbaruiPassword,
            id: data[index].id
        };

        return successRes(res, 200, "Data berhasil di perbarui", data[index]);
    } catch (err) {
        return errorRes(res, 500, "Terjadi kesalahan server", err.message);
    };
};

// DELETE menghapus data berdasarkan id
export function hapusData(req,res) {
    const id = Number(req.params.id);
    const index = data.findIndex((item) => item.id === id);

    if (index === -1) {
        return errorRes(res, 404, "Data tidak ditemukan");
    };

    const deleted = data.splice(index, 1)[0];
    return successRes(res, 200, "Data berhasil di hapus", deleted); 
};

// POST login dengan bcrypt.compare
export async function login(req,res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return errorRes(res, 400, "Email dan password-nya wajib di isi");
        };

        const user = data.find((item) => item.email === email);
        if (!user) {
            return errorRes(res, 404, "Email tidak ditemukan");
        };

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return errorRes(res, 401, "Password salah");
        };

        return successRes(res, 200, "Login berhasil", {
            id: user.id,
            nama: user.nama,
            email: user.email
        });
    } catch (err) {
        return errorRes(res, 500, "Terjadi kesalahan server", err.message);
    };
};