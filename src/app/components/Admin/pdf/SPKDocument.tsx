import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import SizeTableSPK from './tableSizeSPK';

interface OrderData {
  id: string;
  createdAt: string;

  namaPemesan: string;
  namaInstansi: string | null;
  nomorTelepon: string;

  kategori: string;
  produk: string;

  kodeWarna: string | null;

  qtyMerch: number | null;

  linkDesain: string | null;
  keterangan: string | null;

  items: {
    id: string;
    ukuran: string;
    lengan: string | null;
    qty: number;
  }[];

  personalData: {
    id: string;
    nama: string | null;
    nomor: string | null;
    jabatan: string | null;
    ukuran: string | null;
    lengan: string | null;
  }[];
}

interface SPKDocumentProps {
  bahan: string;
  kode: string;
  keteranganAdmin: string;
  linkGdrive: string;
  alamat: string;
  order: OrderData | null;
  displayImages: string[];
  borderImages: string[];
  sizeCardImage: string | null;
}

const styles = StyleSheet.create({
  page: {
    padding: 12,
    fontSize: 12,
    fontFamily: 'Helvetica',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 2,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 2,
  },
  text: {
    marginBottom: 10,
    lineHeight: 1.5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  imageContainer: {
    width: '45%',
    height: 150,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  },
  singleImage: {
    width: "100%",
    height: "100%",
    objectFit: 'contain',
    marginTop: 10,
  },


  // -----------------header---------------------
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 5,
  },
  logo: {
    width: 50,
    height: 50,
  },
  headerRight: {
    flexDirection: 'row',
    backgroundColor: '#006699',
    borderRadius: 20,
    overflow: 'hidden',
    height: 35,
    alignItems: 'center',
    width: '75%',
  },
  spkBadge: {
    color: '#fff',
    fontWeight: 'bold',
    paddingHorizontal: 15,
    fontSize: 11,
  },
  instansiBadge: {
    backgroundColor: '#ff6622',
    color: '#000',
    fontWeight: 'bold',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    paddingTop: 8,
  },
  addressText: {
    fontSize: 8,
    fontWeight: 'bold',
    marginTop: 1,
    textAlign: 'center',
    width: '100%',
    marginBottom: 10,
  },

  // ------------------Halaman 1--------------------
  titleAttention: {
    color: '#006699',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  listText: {
    color: '#006699',
    fontWeight: 'bold',
    flex: 1,
    fontSize: 20,
    lineHeight: 1.4,
  },

  // -------------------Halaman 2--------------------

});


const HeaderComponent = ({ namaInstansi }: { namaInstansi: string | null }) => (
  <View fixed style={{ marginBottom: 5 }}>
    <View style={styles.headerContainer}>
      <Image style={styles.logo} src="/Logo/logo.png" />
      <View style={styles.headerRight}>
        <Text style={styles.spkBadge}>SURAT PERINTAH KERJA</Text>
        <Text style={styles.instansiBadge}>{namaInstansi ?? "-"}</Text>
      </View>
    </View>
    <Text style={styles.addressText}>
      Jl. Dr Setia Budi Gang Manggis 2 Rt2/Rw4, Pondok Kacang Timur, Pondok Aren, Banten (085814584582)
    </Text>
  </View>
);


// Menggunakan deklarasi fungsi standar agar lebih aman saat modul dievaluasi oleh browser
export default function SPKDocument({ order, displayImages, borderImages, sizeCardImage, bahan,
  kode,
  keteranganAdmin,
  linkGdrive,
  alamat }: SPKDocumentProps) {

  {/* 2. Lakukan opsional checking / kondisi jika objek 'order' bernilai null */ }
  if (!order) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <Text style={styles.text}>Memuat data order atau data tidak ditemukan...</Text>
        </Page>
      </Document>
    );
  }
  const heightDisplay =
    displayImages.length > 3
      ? 120
      : 180;
  const heightBordir =
    borderImages.length > 3
      ? 100
      : 150;
  return (
    <Document>
      {/* HALAMAN 1: Lorem Ipsum */}
      <Page size="A4" style={styles.page}>
        <HeaderComponent namaInstansi={order.namaInstansi} />
        <Text style={styles.titleAttention}>MOHON DIBACA DENGAN SEKSAMA</Text>
        <View style={styles.listContainer}>
          <View style={styles.listItem}><Text style={styles.listText}>1. Segala bentuk produksi, kode warna, jenis kain adalah benar menyesuaikan dengan SPK yang sudah dikirimkan kepada konsumen</Text></View>
          <View style={styles.listItem}><Text style={styles.listText}>2. Pengajuan complain hanya bisa diberikan apabila terdapat kesalahan produksi internal (masih terdapat didalam SPK)</Text></View>
          <View style={styles.listItem}><Text style={styles.listText}>3. Batas pengajuan complain maksimal 7 hari setelah barang diterima</Text></View>
          <View style={styles.listItem}><Text style={styles.listText}>4. Barang yang diterima wajib di unboxing sejelas-jelasnya dengan format video</Text></View>
          <View style={styles.listItem}><Text style={styles.listText}>5. Pengajuan claim garansi berlaku mengikuti kesesuaian format pemesanan yang dikirimkan oleh konsumen</Text></View>
          <View style={styles.listItem}><Text style={styles.listText}>6. Waktu deadline (SELESAI) merupakan waktu selesai produksi dan bukan termasuk pengiriman</Text></View>
        </View>
      </Page>

      {/* HALAMAN 2: Gambar Display & Detail Bordir */}
      <Page size="A4" style={styles.page}>
        <HeaderComponent namaInstansi={order.namaInstansi} />

        {/* ================= JENIS ================= */}
        <View
          style={{
            flexDirection: "row",
            marginBottom: 5,
          }}
        >
          <View
            style={{
              width: 70,
              backgroundColor: "#006699",
              padding: 4,
              borderRadius: 5,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 11, fontWeight: "bold" }}>
              JENIS
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: "#ff6622",
              padding: 4,
              borderRadius: 5,
            }}
          >
            <Text style={{ fontSize: 11 }}>
              {order.produk}
            </Text>
          </View>
        </View>

        {/* ================= BAHAN & KODE ================= */}
        <View
          style={{
            flexDirection: "row",
            gap: 6,
            marginBottom: 8,
          }}
        >

          {/* BAHAN */}
          <View
            style={{
              flex: 1,
              flexDirection: "row",
            }}
          >
            <View
              style={{
                width: 70,
                backgroundColor: "#006699",
                padding: 4,
                borderTopLeftRadius: 5,
                borderBottomLeftRadius: 5,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 11, fontWeight: "bold" }}>
                BAHAN
              </Text>
            </View>

            <View
              style={{
                flex: 1,
                backgroundColor: "#ff6622",
                padding: 4,
                borderTopRightRadius: 5,
                borderBottomRightRadius: 5,
              }}
            >
              <Text style={{ fontSize: 11 }}>
                {bahan}
              </Text>
            </View>
          </View>

          {/* KODE */}
          <View
            style={{
              flex: 1,
              flexDirection: "row",
            }}
          >
            <View
              style={{
                width: 70,
                backgroundColor: "#006699",
                padding: 4,
                borderTopLeftRadius: 5,
                borderBottomLeftRadius: 5,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 11, fontWeight: "bold" }}>
                KODE
              </Text>
            </View>

            <View
              style={{
                flex: 1,
                backgroundColor: "#ff6622",
                padding: 4,
                borderTopRightRadius: 5,
                borderBottomRightRadius: 5,
              }}
            >
              <Text style={{ fontSize: 11 }}>
                {kode}
              </Text>
            </View>
          </View>

        </View>





        <Text style={styles.sectionTitle}>DISPLAY</Text>

        <View
          style={{
            border: "1 solid #ddd",
            padding: 6,
            marginBottom: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 3,
            }}
          >
            {displayImages.map((img, index) => (
              <Image
                key={index}
                src={img}
                style={{
                  width: "31%",
                  height: heightDisplay,
                  objectFit: "contain",
                }}
              />
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          DETAIL BORDIR
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 3,
            marginBottom: 15,
          }}
        >
          {borderImages.map((img, index) => (
            <Image
              key={index}
              src={img}
              style={{
                width: "31%",
                height: heightBordir,
                objectFit: "contain",
                border: "1 solid #ddd",
              }}
            />
          ))}
        </View>

        <View
          style={{
            marginTop: 10,
          }}
        >
          <Text style={styles.sectionTitle}>
            UKURAN
          </Text>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "flex-start",
              alignItems: "flex-start",
            }}
          >
            <SizeTableSPK items={order.items} />
          </View>
        </View>



      </Page>

      <Page size="A4" style={styles.page}>
        <HeaderComponent namaInstansi={order.namaInstansi} />

        {/* CONTAINER UTAMA BLOCK INFORMASI */}
        <View style={{ marginTop: 20, borderTop: "1 solid #e5e7eb", paddingTop: 15 }}>

          {/* ROW 1: KETERANGAN */}
          <View style={{ marginBottom: 16 }}>
            {/* Label Aksen Menurun */}
            <View style={{ borderLeft: "4 solid #006699", paddingLeft: 8, marginBottom: 6 }}>
              <Text style={{ color: "#006699", fontSize: 12, fontFamily: "Helvetica-Bold" }}>
                KETERANGAN
              </Text>
            </View>
            {/* Isi Konten (Diperbesar) */}
            <View style={{ backgroundColor: "#f9fafb", border: "1 solid #d1d5db", padding: 10, borderRadius: 4 }}>
              <Text style={{ fontSize: 11, color: "#1f2937", lineHeight: 1.5 }}>
                {keteranganAdmin || "-"}
              </Text>
            </View>
          </View>

          {/* ROW 2: LINK GDRIVE */}
          <View style={{ marginBottom: 16 }}>
            {/* Label Aksen Menurun */}
            <View style={{ borderLeft: "4 solid #006699", paddingLeft: 8, marginBottom: 6 }}>
              <Text style={{ color: "#006699", fontSize: 12, fontFamily: "Helvetica-Bold" }}>
                LINK GDRIVE
              </Text>
            </View>
            {/* Isi Konten (Diperbesar) */}
            <View style={{ backgroundColor: "#f3f4f6", border: "1 solid #d1d5db", padding: 10, borderRadius: 4 }}>
              <Text style={{ fontSize: 10, color: "#1d4ed8", fontFamily: "Courier-Bold" }}>
                {linkGdrive || "-"}
              </Text>
            </View>
          </View>

          {/* ROW 3: ALAMAT KIRIM */}
          <View style={{ marginBottom: 16 }}>
            {/* Label Aksen Menurun */}
            <View style={{ borderLeft: "4 solid #006699", paddingLeft: 8, marginBottom: 6 }}>
              <Text style={{ color: "#006699", fontSize: 12, fontFamily: "Helvetica-Bold", }}>
                ALAMAT KIRIM
              </Text>
            </View>
            {/* Isi Konten (Diperbesar) */}
            <View style={{ backgroundColor: "#f9fafb", border: "1 solid #d1d5db", padding: 10, borderRadius: 4 }}>
              <Text style={{ fontSize: 11, color: "#1f2937", lineHeight: 1.5 }}>
                {alamat || "-"}
              </Text>
            </View>
          </View>

          {/* ROW 4: PENERIMA */}
          <View style={{ marginBottom: 16 }}>
            {/* Label Aksen Menurun */}
            <View style={{ borderLeft: "4 solid #006699", paddingLeft: 8, marginBottom: 6 }}>
              <Text style={{ color: "#006699", fontSize: 12, fontFamily: "Helvetica-Bold", }}>
                PENERIMA
              </Text>
            </View>
            {/* Isi Konten (Diperbesar) */}
            <View style={{ backgroundColor: "#f9fafb", border: "1 solid #d1d5db", padding: 10, borderRadius: 4 }}>
              <Text style={{ fontSize: 11, color: "#1f2937", fontFamily: "Helvetica-Bold" }}>
                {order.namaPemesan || "-"}
              </Text>
            </View>
          </View>

        </View>
      </Page>


      <Page size="A4" style={styles.page}>
        <HeaderComponent namaInstansi={order.namaInstansi} />
        {sizeCardImage ? (
          <Image src={sizeCardImage} style={styles.singleImage} />
        ) : (
          <Text style={styles.text}>Tidak ada gambar size card.</Text>
        )}
      </Page>


      {/* HALAMAN 4 : DATA PERSONAL */}
      <Page size="A4" style={styles.page}>
        <HeaderComponent namaInstansi={order.namaInstansi} />

        <Text
          style={{
            fontSize: 16,
            fontFamily: "Helvetica-Bold",
            marginBottom: 10,
            color: "#006699",
          }}
        >
          DATA PERSONAL
        </Text>

        {order.personalData.length === 0 ? (
          <Text>Tidak ada data personal.</Text>
        ) : (
          <View
            style={{
              border: "1 solid #000",
            }}
          >
            {/* Header */}
            <View
              style={{
                flexDirection: "row",
                backgroundColor: "#006699",
                color: "#fff",
              }}
            >
              <Text
                style={{
                  width: "8%",
                  padding: 6,
                  fontSize: 8,
                  textAlign: "center",
                  color: "#fff",
                  borderRight: "1 solid #fff",
                  fontFamily: "Helvetica-Bold",
                }}
              >
                No
              </Text>

              <Text
                style={{
                  width: "14%",
                  padding: 6,
                  fontSize: 8,
                  textAlign: "center",
                  color: "#fff",
                  borderRight: "1 solid #fff",
                  fontFamily: "Helvetica-Bold",
                }}
              >
                Ukuran
              </Text>

              <Text
                style={{
                  width: "14%",
                  padding: 6,
                  fontSize: 8,
                  textAlign: "center",
                  color: "#fff",
                  borderRight: "1 solid #fff",
                  fontFamily: "Helvetica-Bold",
                }}
              >
                Lengan
              </Text>

              <Text
                style={{
                  width: "24%",
                  padding: 6,
                  fontSize: 8,
                  textAlign: "center",
                  color: "#fff",
                  borderRight: "1 solid #fff",
                  fontFamily: "Helvetica-Bold",
                }}
              >
                Nama
              </Text>

              <Text
                style={{
                  width: "20%",
                  padding: 6,
                  fontSize: 8,
                  textAlign: "center",
                  color: "#fff",
                  borderRight: "1 solid #fff",
                  fontFamily: "Helvetica-Bold",
                }}
              >
                Nomor
              </Text>

              <Text
                style={{
                  width: "20%",
                  padding: 6,
                  fontSize: 8,
                  textAlign: "center",
                  color: "#fff",
                  fontFamily: "Helvetica-Bold",
                }}
              >
                Jabatan
              </Text>
            </View>

            {/* Body */}
            {order.personalData.map((person, index) => (
              <View
                key={person.id}
                style={{
                  flexDirection: "row",
                  borderTop: "1 solid #ddd",
                  minHeight: 24,
                }}
              >
                <Text
                  style={{
                    width: "8%",
                    padding: 5,
                    fontSize: 7,
                    textAlign: "center",
                    borderRight: "1 solid #ddd",
                  }}
                >
                  {index + 1}
                </Text>

                <Text
                  style={{
                    width: "14%",
                    padding: 5,
                    fontSize: 7,
                    textAlign: "center",
                    borderRight: "1 solid #ddd",
                  }}
                >
                  {person.ukuran ?? "-"}
                </Text>

                <Text
                  style={{
                    width: "14%",
                    padding: 5,
                    fontSize: 7,
                    textAlign: "center",
                    borderRight: "1 solid #ddd",
                  }}
                >
                  {person.lengan ?? "-"}
                </Text>

                <Text
                  style={{
                    width: "24%",
                    padding: 5,
                    fontSize: 7,
                    borderRight: "1 solid #ddd",
                  }}
                >
                  {person.nama ?? "-"}
                </Text>

                <Text
                  style={{
                    width: "20%",
                    padding: 5,
                    fontSize: 7,
                    textAlign: "center",
                    borderRight: "1 solid #ddd",
                  }}
                >
                  {person.nomor ?? "-"}
                </Text>

                <Text
                  style={{
                    width: "20%",
                    padding: 5,
                    fontSize: 7,
                    textAlign: "center",
                  }}
                >
                  {person.jabatan ?? "-"}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}