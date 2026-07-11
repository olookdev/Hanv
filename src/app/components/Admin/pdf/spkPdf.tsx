import {
    Document,
    Page,
    Text,
    View,
    Image,
    StyleSheet,
} from "@react-pdf/renderer";
import SizeTableSPK from "./tableSizeSPK";

type Props = {
    order: any;
    desainProduk: string[];
    detailBordir: string[];
    sizeCard: string;
};

const styles = StyleSheet.create({
    page: {
        padding: 15,
        fontFamily: "Helvetica",
        position: 'relative',
    },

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
        marginTop: 3,
        textAlign: 'center',
        width: '100%',
        marginBottom: 10,
    },

    // --- STYLING HALAMAN 1 ---
    titleAttention: {
        color: '#006699',
        fontSize: 16,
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
    listNumber: {
        color: '#006699',
        fontWeight: 'bold',
        width: 20,
        fontSize: 13,
    },
    listText: {
        color: '#006699',
        fontWeight: 'bold',
        flex: 1,
        fontSize: 13,
        lineHeight: 1.4,
    },

    // --- STYLING HALAMAN 2 (NEW LAYOUT) ---
    metaContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 10,
    },
    metaItem: {
        flexDirection: 'row',
        borderRadius: 5,
        overflow: 'hidden',
        fontSize: 10,
        fontWeight: 'bold',
    },
    metaLabel: {
        backgroundColor: '#006699',
        color: '#fff',
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    metaValue: {
        backgroundColor: '#ff6622',
        color: '#000',
        paddingHorizontal: 12,
        paddingVertical: 4,
        minWidth: 80,
    },

    // Layout Utama Halaman 2 split Kiri & Kanan
    mainContentGrid: {
        flexDirection: 'row',
        gap: 10,
    },
    leftColumn: {
        width: '63%',
        flexDirection: 'column',
        gap: 10,
    },
    rightColumn: {
        width: '37%',
    },

    // Kotak Display Gambar & Keterangan bawah
    boxBorder: {
        borderWidth: 2,
        borderColor: '#000',
        position: 'relative',
        padding: 5,
    },
    boxTitleBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#006699',
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
        paddingHorizontal: 1,
        paddingVertical: 1,
        borderBottomLeftRadius: 5,
        zIndex: 10,
    },
    displayBox: {
        borderWidth: 2,
        borderColor: "#000",
        padding: 5,
        minHeight: 180,
    },
    sizecardImage: {
        width: '100%',
        objectFit: 'contain',
        marginTop: 15,
    },
    detailBordirImage: {
        width: '100%',
        height: 130,
        objectFit: 'contain',
        marginTop: 15,
    },

    // Box Keterangan & Alamat Seksi Bawah Kiri
    infoSectionBox: {
        borderWidth: 2,
        borderColor: '#000',
        marginTop: 10,
        position: 'relative',
    },
    infoRow: {
        borderBottomWidth: 2,
        borderBottomColor: '#000',
        padding: 6,
        minHeight: 35,
        justifyContent: 'center',
    },
    infoRowLast: {
        padding: 6,
        minHeight: 35,
        justifyContent: 'center',
    },
    infoText: {
        fontSize: 8,
        color: '#000',
        width: '78%',
        lineHeight: 1.2,
    },
    infoBadgeRight: {
        position: 'absolute',
        right: 0,
        backgroundColor: '#006699',
        color: '#fff',
        fontSize: 9,
        fontWeight: 'bold',
        paddingVertical: 5,
        width: '22%',
        textAlign: 'center',
        height: '100%',
    },

    // Tabel Ukuran Baju (Kanan)
    sizeTable: {
        width: '100%',
    },
    sizeHeader: {
        backgroundColor: '#ff6622',
        color: '#000',
        fontWeight: 'bold',
        fontSize: 11,
        textAlign: 'center',
        paddingVertical: 8,
        borderWidth: 2,
        borderColor: '#ff6622',
    },
    sizeRow: {
        flexDirection: 'row',
        marginTop: 5,
    },
    sizeLabelCell: {
        width: '45%',
        backgroundColor: '#ff6622',
        color: '#000',
        fontWeight: 'bold',
        fontSize: 12,
        textAlign: 'center',
        paddingVertical: 5,
    },
    sizeValueCell: {
        width: '55%',
        backgroundColor: '#006699',
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
        textAlign: 'center',
        paddingVertical: 5,
        marginLeft: 5,
    },
    totalRow: {
        flexDirection: 'row',
        marginTop: 8,
    },
    totalLabelCell: {
        width: '70%',
        backgroundColor: '#ff6622',
        color: '#000',
        fontWeight: 'bold',
        fontSize: 13,
        textAlign: 'center',
        paddingVertical: 6,
    },
    totalValueCell: {
        width: '30%',
        backgroundColor: '#006699',
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
        textAlign: 'center',
        paddingVertical: 6,
        marginLeft: 5,
    },
    footerWarning: {
        color: 'red',
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 15,
        textAlign: 'left',
    },
    imageGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 5,
        marginTop: 15,
    },

    imageBordir: {
        width: "48%",
        height: 75,
        objectFit: "contain",
    },
    imageDisplay: {
        width: "48%",
        height: 100,
        objectFit: "contain",
    },
});

const HeaderComponent = ({ namaInstansi }: { namaInstansi: string }) => (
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

function ImageSection({
    title,
    images,
}: {
    title: string;
    images: string;
}) {
    return (
        <>
            <Page size="A4" style={styles.page}>
                <HeaderComponent namaInstansi="HANV KONVEKSI" />

                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "bold",
                        textAlign: "center",
                        marginBottom: 15,
                        color: "#006699",
                    }}
                >
                    {title}
                </Text>

                <View
                    style={{
                        flex: 1,
                        borderWidth: 2,
                        borderColor: "#000",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: 10,
                    }}
                >
                    <Image
                        src={images}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                        }}
                    />
                </View>
            </Page>

        </>
    );
}

export default function SpkPdf({
    order,
    desainProduk,
    detailBordir,
    sizeCard,
}: Props) {

    // Kalkulasi Total Quantity Baju Lengan Panjang / Pendek
    const totalQty = order.items ? order.items.reduce((a: number, b: any) => a + (b.qty || 0), 0) : 0;

    // Helper untuk mengambil value size secara dinamis dari order items
    const getSizeQty = (sizeName: string) => {
        const item = order.items?.find((i: any) => i.size?.toUpperCase() === sizeName.toUpperCase());
        return item ? item.qty : "";
    };

    return (
        <Document>
            {/* --- HALAMAN 1: PERATURAN / TERMS --- */}
            <Page size="A4" style={styles.page}>
                <HeaderComponent namaInstansi={order.namaInstansi} />
                <Text style={styles.titleAttention}>MOHON DIBACA DENGAN SEKSAMA</Text>
                <View style={styles.listContainer}>
                    <View style={styles.listItem}><Text style={styles.listNumber}>1.</Text><Text style={styles.listText}>Segala bentuk produksi, kode warna, jenis kain adalah benar menyesuaikan dengan SPK yang sudah dikirimkan kepada konsumen</Text></View>
                    <View style={styles.listItem}><Text style={styles.listNumber}>2.</Text><Text style={styles.listText}>Pengajuan complain hanya bisa diberikan apabila terdapat kesalahan produksi internal (masih terdapat didalam SPK)</Text></View>
                    <View style={styles.listItem}><Text style={styles.listNumber}>3.</Text><Text style={styles.listText}>Batas pengajuan complain maksimal 7 hari setelah barang diterima</Text></View>
                    <View style={styles.listItem}><Text style={styles.listNumber}>4.</Text><Text style={styles.listText}>Barang yang diterima wajib di unboxing sejelas-jelasnya dengan format video</Text></View>
                    <View style={styles.listItem}><Text style={styles.listNumber}>5.</Text><Text style={styles.listText}>Pengajuan claim garansi berlaku mengikuti kesesuaian format pemesanan yang dikirimkan oleh konsumen</Text></View>
                    <View style={styles.listItem}><Text style={styles.listNumber}>6.</Text><Text style={styles.listText}>Waktu deadline (SELESAI) merupakan waktu selesai produksi dan bukan termasuk pengiriman</Text></View>
                </View>
            </Page>

            {/* ================= HALAMAN 2: BARU (SESUAI GAMBAR) ================= */}
            <Page size="A4" style={styles.page}>
                <HeaderComponent namaInstansi={order.namaInstansi} />

                {/* Jenis, Bahan, Kode Badges */}
                <View style={styles.metaContainer}>
                    <View style={styles.metaItem}>
                        <Text style={styles.metaLabel}>JENIS</Text>
                        <Text style={styles.metaValue}>{order.produk}</Text>
                    </View>
                    <View style={styles.metaItem}>
                        <Text style={styles.metaLabel}>BAHAN</Text>
                        <Text style={styles.metaValue}>{order.kategori}</Text>
                    </View>
                    <View style={styles.metaItem}>
                        <Text style={styles.metaLabel}>KODE</Text>
                        <Text style={styles.metaValue}>{order.kodeWarna}</Text>
                    </View>
                </View>

                {/* Main Split Grid */}
                <View style={styles.mainContentGrid}>

                    {/* KOLOM KIRI (Display mockup gambar + Informasi alamat/keterangan) */}
                    <View style={styles.leftColumn}>

                        {/* Box Desain Produk */}
                        <View style={styles.boxBorder}>
                            <Text style={styles.boxTitleBadge}>DISPLAY</Text>
                            <View style={styles.imageGrid}>
                                {desainProduk.map((img, index) => (
                                    <Image
                                        key={index}
                                        src={img}
                                        style={styles.imageDisplay}
                                    />
                                ))}
                            </View>
                        </View>

                        {/* Box Detail Bordir */}
                        <View style={styles.boxBorder}>
                            <Text style={styles.boxTitleBadge}>DETAIL BORDIR</Text>
                            <View style={styles.imageGrid}>
                                {detailBordir.map((img, index) => (
                                    <Image
                                        key={index}
                                        src={img}
                                        style={styles.imageBordir}
                                    />
                                ))}
                            </View>
                        </View>

                        {/* Seksi Keterangan, Alamat & Penerima */}
                        <View style={styles.infoSectionBox}>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoText}>{order.keterangan}</Text>
                                <Text style={styles.infoBadgeRight}>KETERANGAN</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoText}>https://drive.google.com/drive/folders/...</Text>
                                <Text style={styles.infoBadgeRight}>LINK GDRIVE</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoText}>{order.alamat || "Kampung dukuh, jl masjid jami al baidho rt3 rw5 no 7c, sudimara selatan, ciledug, kota tangerang"}</Text>
                                <Text style={styles.infoBadgeRight}>ALAMAT</Text>
                            </View>
                            <View style={styles.infoRowLast}>
                                <Text style={styles.infoText}>{order.namaPemesan || "Muda Ferdiansyah"} ({order.telepon || "089622835328"})</Text>
                                <Text style={styles.infoBadgeRight}>PENERIMA</Text>
                            </View>
                        </View>

                    </View>

                    {/* KOLOM KANAN (Tabel Ukuran Lengan) */}
                    <View style={styles.rightColumn}>
                        <View style={{ marginTop: 20 }}>
                            <SizeTableSPK items={order.items} />
                        </View>
                    </View>

                </View>



                <Text style={styles.footerWarning}>*MOHON DICEK KEMBALI, PENGERJAAN AKAN SESUAI DENGAN ORDER INI</Text>
            </Page>
            <ImageSection
                title="SIZE CARD"
                images={sizeCard}
            />
        </Document>
    );
}