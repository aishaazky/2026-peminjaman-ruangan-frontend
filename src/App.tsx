import { useEffect, useState } from "react";
import axios from "axios";
import { Peminjaman } from "./types/Peminjaman";

function App() {
  const [view, setView] = useState<"peminjaman" | "ruangan">("peminjaman");
  const [peminjamans, setPeminjamans] = useState<Peminjaman[]>([]);
  const [daftarRuangan, setDaftarRuangan] = useState<any[]>([]);

  // State Form Peminjaman
  const [formP, setFormP] = useState({
    namaPeminjam: "",
    ruangan: "",
    tanggal: "",
    keperluan: "",
    status: "Menunggu Persetujuan",
  });
  const [editIdP, setEditIdP] = useState<number | null>(null);

  // State Form Ruangan
  const [formR, setFormR] = useState({
    namaRuangan: "",
    lokasi: "",
    kapasitas: 0,
  });
  const [editIdR, setEditIdR] = useState<number | null>(null);

  const API_PEMINJAMAN = "http://localhost:5065/api/Peminjaman";
  const API_RUANGAN = "http://localhost:5065/api/Ruangan";

  const ambilData = async () => {
    try {
      const resP = await axios.get(API_PEMINJAMAN);
      setPeminjamans(resP.data);
      const resR = await axios.get(API_RUANGAN);
      setDaftarRuangan(resR.data);
    } catch (error) {
      console.error("Gagal sinkronisasi data:", error);
    }
  };

  // --- LOGIKA PEMINJAMAN ---
  const simpanPeminjaman = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editIdP) {
        // Mengirim data formP LENGKAP termasuk status ke backend
        await axios.put(`${API_PEMINJAMAN}/${editIdP}`, formP);
        alert("Status Berhasil Diperbarui!");
      } else {
        await axios.post(API_PEMINJAMAN, formP);
        alert("Peminjaman Baru Berhasil Disimpan!");
      }

      // Reset form dan ID edit setelah sukses
      setFormP({
        namaPeminjam: "",
        ruangan: "",
        tanggal: "",
        keperluan: "",
        status: "Menunggu Persetujuan",
      });
      setEditIdP(null);
      ambilData(); // Ambil data terbaru dari database
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      alert("Terjadi kesalahan saat menyimpan data.");
    }
  };

  // --- LOGIKA RUANGAN ---
  const simpanRuangan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editIdR) await axios.put(`${API_RUANGAN}/${editIdR}`, formR);
    else await axios.post(API_RUANGAN, formR);
    setFormR({ namaRuangan: "", lokasi: "", kapasitas: 0 });
    setEditIdR(null);
    ambilData();
  };

  const hapusData = async (type: "P" | "R", id: number) => {
    if (window.confirm("Yakin ingin menghapus data ini?")) {
      const url = type === "P" ? API_PEMINJAMAN : API_RUANGAN;
      await axios.delete(`${url}/${id}`);
      ambilData();
    }
  };

  // Helper Warna & Teks Status
  const getStatusDisplay = (status: string) => {
    switch (status) {
      case "Disetujui":
        return { label: "Disetujui", bg: "#28a745", color: "white" };
      case "Ditolak":
        return { label: "Ditolak", bg: "#dc3545", color: "white" };
      default:
        return { label: "Menunggu Persetujuan", bg: "#ffc107", color: "black" };
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  const colors = {
    navy: "#1a2a6c",
    gold: "#fdbb2d",
    white: "#ffffff",
    gray: "#f4f7f6",
  };

  return (
    <div
      style={{
        backgroundColor: colors.gray,
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Segoe UI",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          backgroundColor: colors.white,
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <div>
            <h1 style={{ color: colors.navy, margin: 0 }}>
              Peminjaman Ruangan PENS
            </h1>
            <p style={{ color: "#666" }}>Sistem Pencatatan & Manajemen Ruang</p>
          </div>
          <div>
            <button
              onClick={() => setView("peminjaman")}
              style={tabBtn(view === "peminjaman")}
            >
              Sewa Ruang
            </button>
            <button
              onClick={() => setView("ruangan")}
              style={tabBtn(view === "ruangan")}
            >
              Data Ruangan
            </button>
          </div>
        </header>

        {view === "peminjaman" ? (
          /* VIEW PEMINJAMAN */
          <>
            <div
              style={{
                backgroundColor: colors.navy,
                padding: "25px",
                borderRadius: "12px",
                color: "white",
                marginBottom: "30px",
              }}
            >
              <h3>
                {editIdP ? "Update Status / Data" : "Input Peminjaman Baru"}
              </h3>
              <form
                onSubmit={simpanPeminjaman}
                style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
              >
                <input
                  type="text"
                  placeholder="Nama Lengkap "
                  required
                  value={formP.namaPeminjam}
                  onChange={(e) =>
                    setFormP({ ...formP, namaPeminjam: e.target.value })
                  }
                  style={inputStyle}
                />
                <select
                  required
                  value={formP.ruangan}
                  onChange={(e) =>
                    setFormP({ ...formP, ruangan: e.target.value })
                  }
                  style={inputStyle}
                >
                  <option value="">-- Pilih Ruangan --</option>
                  {daftarRuangan.map((r) => (
                    <option key={r.id} value={r.namaRuangan}>
                      {r.namaRuangan}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  required
                  value={formP.tanggal}
                  onChange={(e) =>
                    setFormP({ ...formP, tanggal: e.target.value })
                  }
                  style={inputStyle}
                />
                {editIdP && (
                  <select
                    value={formP.status}
                    onChange={(e) =>
                      setFormP({ ...formP, status: e.target.value })
                    }
                    style={{ ...inputStyle, backgroundColor: colors.gold }}
                  >
                    <option value="Menunggu Persetujuan">Menunggu</option>
                    <option value="Disetujui">Disetujui</option>
                    <option value="Ditolak">Ditolak</option>
                  </select>
                )}
                <input
                  type="text"
                  placeholder="Keperluan"
                  required
                  value={formP.keperluan}
                  onChange={(e) =>
                    setFormP({ ...formP, keperluan: e.target.value })
                  }
                  style={inputStyle}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: colors.gold,
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "5px",
                    fontWeight: "bold",
                  }}
                >
                  Kirim
                </button>
              </form>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ backgroundColor: colors.navy, color: "white" }}>
                <tr>
                  <th style={thStyle}>Peminjam & Keperluan</th>
                  <th style={thStyle}>Ruangan</th>
                  <th style={thStyle}>Tanggal</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {peminjamans.map((p) => {
                  const s = getStatusDisplay(p.status);
                  return (
                    <tr key={p.id} style={{ borderBottom: "1px solid #ddd" }}>
                      <td style={tdStyle}>
                        <strong>{p.namaPeminjam}</strong>
                        <br />
                        <small>{p.keperluan}</small>
                      </td>
                      <td style={tdStyle}>{p.ruangan}</td>
                      <td style={tdStyle}>{p.tanggal}</td>
                      <td style={tdStyle}>
                        <span
                          style={{
                            backgroundColor: s.bg,
                            color: s.color,
                            padding: "5px 12px",
                            borderRadius: "6px",
                            fontSize: "0.7rem",
                            fontWeight: "bold",
                          }}
                        >
                          {s.label}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <button
                          onClick={() => {
                            setEditIdP(p.id);
                            setFormP(p);
                          }}
                          style={editBtn}
                        >
                          Edit/ACC
                        </button>
                        <button
                          onClick={() => hapusData("P", p.id)}
                          style={delBtn}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        ) : (
          /* VIEW DATA RUANGAN */
          <>
            <div
              style={{
                backgroundColor: colors.navy,
                padding: "25px",
                borderRadius: "12px",
                color: "white",
                marginBottom: "30px",
              }}
            >
              <h3>{editIdR ? "Update Data Ruangan" : "Tambah Ruangan Baru"}</h3>
              <form
                onSubmit={simpanRuangan}
                style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
              >
                <input
                  type="text"
                  placeholder="Nama Ruangan"
                  required
                  value={formR.namaRuangan}
                  onChange={(e) =>
                    setFormR({ ...formR, namaRuangan: e.target.value })
                  }
                  style={inputStyle}
                />
                <input
                  type="text"
                  placeholder="Lokasi"
                  required
                  value={formR.lokasi}
                  onChange={(e) =>
                    setFormR({ ...formR, lokasi: e.target.value })
                  }
                  style={inputStyle}
                />
                <input
                  type="number"
                  placeholder="Kapasitas"
                  required
                  value={formR.kapasitas}
                  onChange={(e) =>
                    setFormR({ ...formR, kapasitas: parseInt(e.target.value) })
                  }
                  style={inputStyle}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: colors.gold,
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "5px",
                    fontWeight: "bold",
                  }}
                >
                  Simpan
                </button>
              </form>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ backgroundColor: colors.navy, color: "white" }}>
                <tr>
                  <th style={thStyle}>Nama Ruangan</th>
                  <th style={thStyle}>Lokasi</th>
                  <th style={thStyle}>Kapasitas</th>
                  <th style={thStyle}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {daftarRuangan.map((r) => (
                  <tr key={r.id} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={tdStyle}>
                      <strong>{r.namaRuangan}</strong>
                    </td>
                    <td style={tdStyle}>{r.lokasi}</td>
                    <td style={tdStyle}>{r.kapasitas} Mahasiswa</td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => {
                          setEditIdR(r.id);
                          setFormR(r);
                        }}
                        style={editBtn}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => hapusData("R", r.id)}
                        style={delBtn}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "5px",
  border: "none",
  flex: "1",
  minWidth: "150px",
  color: "#333",
};
const thStyle = { padding: "15px", textAlign: "left" as "left" };
const tdStyle = { padding: "15px" };
const editBtn = {
  color: "orange",
  border: "none",
  background: "none",
  cursor: "pointer",
  fontWeight: "bold" as "bold",
};
const delBtn = {
  color: "red",
  border: "none",
  background: "none",
  cursor: "pointer",
  marginLeft: "10px",
};
const tabBtn = (active: boolean) => ({
  backgroundColor: active ? "#1a2a6c" : "white",
  color: active ? "white" : "#1a2a6c",
  border: "1px solid #1a2a6c",
  padding: "8px 15px",
  borderRadius: "5px",
  marginLeft: "5px",
  cursor: "pointer",
  fontWeight: "bold" as "bold",
});

export default App;
