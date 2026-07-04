import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
} from "@react-pdf/renderer";

type OrderDetail = {
    id: string;
    createdAt: string;

    namaPemesan: string;
    namaInstansi: string | null;
    nomorTelepon: string;

    kategori: string;
    produk: string;
    sablonBordir: string;

    kodeWarna: string | null;
    jenisFont: string | null;
    kancing: string | null;
    resleting: string | null;
    furing: string | null;
    kantong: string | null;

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
};

const styles = StyleSheet.create({
    page: {
        padding: 30,
        fontSize: 10,
        fontFamily: "Helvetica",
        backgroundColor: "#ffffff",
    },

    header: {
        marginBottom: 18,
        borderBottom: "2 solid #F06A00",
        paddingBottom: 10,
    },

    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#F06A00",
    },

    subtitle: {
        fontSize: 10,
        color: "#666",
        marginTop: 3,
    },

    section: {
        marginTop: 15,
        border: "1 solid #dcdcdc",
        borderRadius: 4,
    },

    sectionHeader: {
        backgroundColor: "#F06A00",
        color: "#fff",
        padding: 7,
        fontSize: 12,
        fontWeight: "bold",
    },

    sectionBody: {
        padding: 10,
    },

    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },

    item: {
        width: "48%",
        marginBottom: 10,
    },

    label: {
        fontSize: 9,
        color: "#666",
        marginBottom: 2,
    },

    value: {
        fontSize: 10,
        fontWeight: "bold",
        color: "#222",
    },

    fullWidth: {
        width: "100%",
        marginBottom: 10,
    },

    totalQty: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#F06A00",
    },

    paragraph: {
        lineHeight: 1.6,
        fontSize: 10,
    },

    link: {
        color: "#2563eb",
        textDecoration: "underline",
        fontSize: 10,
    },
    table: {
        width: "100%",
        border: "1 solid #cccccc",
        marginTop: 8,
    },

    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#F06A00",
    },

    tableRow: {
        flexDirection: "row",
        borderBottom: "1 solid #dddddd",
    },

    th: {
        flex: 1,
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 9,
        textAlign: "center",
        padding: 6,
    },

    td: {
        flex: 1,
        fontSize: 9,
        textAlign: "center",
        padding: 6,
    },
});

export default function OrderPDF({
    order,
}: {
    order: OrderDetail;
}) {

    const totalQty = order.qtyMerch
        ? order.qtyMerch
        : order.items.reduce((a, b) => a + b.qty, 0);

    return (
        <Document>

            <Page size="A4" style={styles.page}>

                {/* ================= HEADER ================= */}

                <View style={styles.header}>

                    <Text style={styles.title}>
                        HANV KONVEKSI
                    </Text>

                    <Text style={styles.subtitle}>
                        Detail Pesanan
                    </Text>

                    <Text style={styles.subtitle}>
                        Dibuat :
                        {" "}
                        {new Date(order.createdAt).toLocaleString("id-ID")}
                    </Text>

                </View>

                {/* ================= INFORMASI PEMESAN ================= */}

                <View style={styles.section}>

                    <Text style={styles.sectionHeader}>
                        Informasi Pemesan
                    </Text>

                    <View style={styles.sectionBody}>

                        <View style={styles.grid}>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Nama Pemesan
                                </Text>

                                <Text style={styles.value}>
                                    {order.namaPemesan}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Instansi
                                </Text>

                                <Text style={styles.value}>
                                    {order.namaInstansi ?? "-"}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Nomor Telepon
                                </Text>

                                <Text style={styles.value}>
                                    {order.nomorTelepon}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Tanggal Pesanan
                                </Text>

                                <Text style={styles.value}>
                                    {new Date(order.createdAt).toLocaleDateString(
                                        "id-ID",
                                        {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        }
                                    )}
                                </Text>
                            </View>

                        </View>

                    </View>

                </View>

                {/* ================= INFORMASI PRODUK ================= */}

                <View style={styles.section}>

                    <Text style={styles.sectionHeader}>
                        Informasi Produk
                    </Text>

                    <View style={styles.sectionBody}>

                        <View style={styles.grid}>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Produk
                                </Text>

                                <Text style={styles.value}>
                                    {order.produk}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Kategori
                                </Text>

                                <Text style={styles.value}>
                                    {order.kategori}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Sablon / Bordir
                                </Text>

                                <Text style={styles.value}>
                                    {order.sablonBordir}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Total Qty
                                </Text>

                                <Text style={styles.totalQty}>
                                    {totalQty} PCS
                                </Text>
                            </View>

                        </View>

                    </View>

                </View>

                {/* ================= SPESIFIKASI ================= */}

                <View style={styles.section}>

                    <Text style={styles.sectionHeader}>
                        Spesifikasi Produk
                    </Text>

                    <View style={styles.sectionBody}>

                        <View style={styles.grid}>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Kode Warna
                                </Text>

                                <Text style={styles.value}>
                                    {order.kodeWarna ?? "-"}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Jenis Font
                                </Text>

                                <Text style={styles.value}>
                                    {order.jenisFont ?? "-"}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Kancing
                                </Text>

                                <Text style={styles.value}>
                                    {order.kancing ?? "-"}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Resleting
                                </Text>

                                <Text style={styles.value}>
                                    {order.resleting ?? "-"}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Furing
                                </Text>

                                <Text style={styles.value}>
                                    {order.furing ?? "-"}
                                </Text>
                            </View>

                            <View style={styles.item}>
                                <Text style={styles.label}>
                                    Kantong
                                </Text>

                                <Text style={styles.value}>
                                    {order.kantong ?? "-"}
                                </Text>
                            </View>

                        </View>

                    </View>

                </View>

                {/* ================= LINK DESAIN ================= */}

                <View style={styles.section}>

                    <Text style={styles.sectionHeader}>
                        Link Desain
                    </Text>

                    <View style={styles.sectionBody}>

                        <Text style={styles.link}>
                            {order.linkDesain ?? "Tidak ada link desain"}
                        </Text>

                    </View>

                </View>

                {/* ================= KETERANGAN ================= */}

                <View style={styles.section}>

                    <Text style={styles.sectionHeader}>
                        Keterangan Tambahan
                    </Text>

                    <View style={styles.sectionBody}>

                        <Text style={styles.paragraph}>
                            {order.keterangan ??
                                "Tidak ada keterangan."}
                        </Text>

                    </View>

                </View>
                {/* ================= DETAIL UKURAN ================= */}

                <View style={styles.section} wrap break>

                    <Text style={styles.sectionHeader}>
                        Detail Ukuran Pesanan
                    </Text>

                    <View style={styles.sectionBody}>

                        {order.items.length === 0 ? (

                            <Text>Tidak ada data ukuran.</Text>

                        ) : (

                            (() => {

                                const defaultUkuran = [
                                    "XS",
                                    "S",
                                    "M",
                                    "L",
                                    "XL",
                                    "2XL",
                                    "3XL",
                                    "4XL",
                                    "5XL",
                                ];

                                const customUkuran = [
                                    ...new Set(
                                        order.items
                                            .map((i) =>
                                                i.ukuran.toUpperCase()
                                            )
                                            .filter(
                                                (u) =>
                                                    !defaultUkuran.includes(u)
                                            )
                                    ),
                                ];

                                const ukuranList = [
                                    ...defaultUkuran,
                                    ...customUkuran,
                                ];

                                const jenisLengan = [
                                    ...new Set(
                                        order.items.map(
                                            (i) =>
                                                i.lengan ??
                                                "Tanpa Keterangan"
                                        )
                                    ),
                                ];

                                return jenisLengan.map((lengan) => {

                                    const dataLengan =
                                        order.items.filter(
                                            (i) =>
                                                (i.lengan ??
                                                    "Tanpa Keterangan") ===
                                                lengan
                                        );

                                    const totalLengan =
                                        dataLengan.reduce(
                                            (a, b) => a + b.qty,
                                            0
                                        );

                                    const half = Math.ceil(ukuranList.length / 2);

                                    const leftColumn = ukuranList.slice(0, half);
                                    const rightColumn = ukuranList.slice(half);

                                    return (

                                        <View
                                            key={lengan}
                                            style={{
                                                marginBottom: 18,
                                                border: "1 solid #cccccc",
                                            }}
                                        >

                                            {/* Header */}

                                            <View
                                                style={{
                                                    backgroundColor:
                                                        "#F06A00",
                                                    padding: 6,
                                                    flexDirection:
                                                        "row",
                                                    justifyContent:
                                                        "space-between",
                                                }}
                                            >
                                                <Text
                                                    style={{
                                                        color: "#fff",
                                                        fontSize: 11,
                                                        fontWeight:
                                                            "bold",
                                                    }}
                                                >
                                                    Lengan {lengan}
                                                </Text>

                                                <Text
                                                    style={{
                                                        color: "#fff",
                                                        fontSize: 10,
                                                    }}
                                                >
                                                    Total :
                                                    {" "}
                                                    {totalLengan}
                                                    {" "}
                                                    PCS
                                                </Text>

                                            </View>

                                            {/* Header Table */}

                                            <View
                                                style={{
                                                    flexDirection: "row",
                                                    backgroundColor: "#efefef",
                                                    borderBottom: "1 solid #ccc",
                                                    paddingVertical: 6,
                                                }}
                                            >

                                                <Text style={{ flex: 2, textAlign: "center", fontWeight: "bold" }}>
                                                    Ukuran
                                                </Text>

                                                <Text style={{ flex: 1, textAlign: "center", fontWeight: "bold" }}>
                                                    Qty
                                                </Text>

                                                <Text style={{ flex: 2, textAlign: "center", fontWeight: "bold" }}>
                                                    Ukuran
                                                </Text>

                                                <Text style={{ flex: 1, textAlign: "center", fontWeight: "bold" }}>
                                                    Qty
                                                </Text>

                                            </View>

                                            {leftColumn.map((ukuran, index) => {

                                                const kanan = rightColumn[index];

                                                const itemKiri = dataLengan.find(
                                                    (i) => i.ukuran.toUpperCase() === ukuran.toUpperCase()
                                                );

                                                const itemKanan = kanan
                                                    ? dataLengan.find(
                                                        (i) => i.ukuran.toUpperCase() === kanan.toUpperCase()
                                                    )
                                                    : null;

                                                return (

                                                    <View
                                                        key={ukuran}
                                                        style={{
                                                            flexDirection: "row",
                                                            borderBottom: "1 solid #eeeeee",
                                                            paddingVertical: 6,
                                                        }}
                                                    >

                                                        {/* Kiri */}

                                                        <Text
                                                            style={{
                                                                flex: 2,
                                                                textAlign: "center",
                                                            }}
                                                        >
                                                            {ukuran}
                                                        </Text>

                                                        <Text
                                                            style={{
                                                                flex: 1,
                                                                textAlign: "center",
                                                                fontWeight: "bold",
                                                            }}
                                                        >
                                                            {itemKiri?.qty ?? 0}
                                                        </Text>

                                                        {/* Kanan */}

                                                        <Text
                                                            style={{
                                                                flex: 2,
                                                                textAlign: "center",
                                                            }}
                                                        >
                                                            {kanan ?? ""}
                                                        </Text>

                                                        <Text
                                                            style={{
                                                                flex: 1,
                                                                textAlign: "center",
                                                                fontWeight: "bold",
                                                            }}
                                                        >
                                                            {itemKanan?.qty ?? ""}
                                                        </Text>

                                                    </View>

                                                );

                                            })}

                                        </View>

                                    );

                                });

                            })()

                        )}

                    </View>

                </View>
                {/* ================= DATA PERSONAL ================= */}

                <View style={styles.section} wrap break>

                    <Text style={styles.sectionHeader}>
                        Data Personal
                    </Text>

                    <View style={styles.sectionBody}>

                        {order.personalData.length === 0 ? (

                            <Text>Tidak ada data personal.</Text>

                        ) : (

                            <View style={styles.table}>

                                {/* Header */}

                                <View style={styles.tableHeader}>

                                    <Text style={{ ...styles.th, flex: 0.6 }}>
                                        No
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 2 }}>
                                        Nama
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 1.2 }}>
                                        Nomor
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 2 }}>
                                        Jabatan
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 1 }}>
                                        Ukuran
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 1.2 }}>
                                        Lengan
                                    </Text>

                                </View>

                                {order.personalData.map((person, index) => (

                                    <View
                                        key={person.id}
                                        style={styles.tableRow}
                                    >

                                        <Text
                                            style={{
                                                ...styles.td,
                                                flex: 0.6,
                                            }}
                                        >
                                            {index + 1}
                                        </Text>

                                        <Text
                                            style={{
                                                ...styles.td,
                                                flex: 2,
                                            }}
                                        >
                                            {person.nama ?? "-"}
                                        </Text>

                                        <Text
                                            style={{
                                                ...styles.td,
                                                flex: 1.2,
                                            }}
                                        >
                                            {person.nomor ?? "-"}
                                        </Text>

                                        <Text
                                            style={{
                                                ...styles.td,
                                                flex: 2,
                                            }}
                                        >
                                            {person.jabatan ?? "-"}
                                        </Text>

                                        <Text
                                            style={{
                                                ...styles.td,
                                                flex: 1,
                                            }}
                                        >
                                            {person.ukuran ?? "-"}
                                        </Text>

                                        <Text
                                            style={{
                                                ...styles.td,
                                                flex: 1.2,
                                            }}
                                        >
                                            {person.lengan ?? "-"}
                                        </Text>

                                    </View>

                                ))}

                            </View>

                        )}

                    </View>

                </View>



                {/* ================= FOOTER ================= */}

                <Text
                    fixed
                    style={{
                        position: "absolute",
                        left: 30,
                        right: 30,
                        bottom: 18,
                        textAlign: "center",
                        fontSize: 9,
                        color: "#666666",
                        borderTop: "1 solid #cccccc",
                        paddingTop: 6,
                    }}
                    render={({ pageNumber, totalPages }) =>
                        `HANV KONVEKSI • Detail Pesanan • Halaman ${pageNumber} / ${totalPages}`
                    }
                />

            </Page>

        </Document>

    );

}