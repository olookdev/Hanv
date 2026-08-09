import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Image,
} from "@react-pdf/renderer";
import SizeTable from "./tableSize";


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

    bahan: string | null;
    deadline: string | null;

    items: {
        id: string;
        ukuran: string;
        lengan: string | null;
        qty: number;
    }[];

    personalData: {
        id: string;
        fields: Record<string, string>;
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
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 18,
        borderBottom: "2 solid #F06A00",
        paddingBottom: 10,
    },

    headerLeft: {
        flex: 1,
    },

    logo: {
        width: 45,
        height: 45,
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
        backgroundColor: "#006699",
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

    const personalColumns = [
        ...new Set(
            order.personalData.flatMap((item) =>
                Object.keys(item.fields ?? {})
            )
        ),
    ];

    return (
        <Document>

            <Page size="A4" style={styles.page}>

                {/* ================= HEADER ================= */}

                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text style={styles.title}>
                            HANV KONVEKSI
                        </Text>

                        <Text style={styles.subtitle}>
                            Detail Pesanan
                        </Text>

                        <Text style={styles.subtitle}>
                            Dibuat : {new Date(order.createdAt).toLocaleString("id-ID")}
                        </Text>
                    </View>

                    <Image
                        src="/Logo/logo.png"
                        style={styles.logo}
                    />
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
                                    Deadline Pesanan
                                </Text>
                                <Text style={styles.value}>
                                    {order.deadline
                                        ? new Date(order.deadline).toLocaleDateString(
                                            "id-ID",
                                            {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            }
                                        )
                                        : "-"}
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
                                    Bahan
                                </Text>
                                <Text style={styles.value}>
                                    {order.bahan ?? "-"}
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
                        <SizeTable items={order.items} />
                    </View>

                </View>


                {/* ================= DATA PERSONAL ================= */}

                <View wrap break>

                    <Text style={styles.sectionHeader}>
                        Spesifikasi Produk
                    </Text>

                    <View style={{ paddingHorizontal: 10, paddingTop: 10, paddingBottom: 10 }}>

                        {order.personalData.length === 0 ? (

                            <Text>Tidak ada data personal.</Text>

                        ) : (

                            <View style={{ border: "1 solid #cccccc" }}>

                                {/* Header — fixed supaya otomatis muncul ulang tiap halaman baru */}
                                <View style={styles.tableHeader} fixed>

                                    <Text style={{ ...styles.th, flex: 0.6 }}>
                                        No
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 1 }}>
                                        Ukuran
                                    </Text>

                                    <Text style={{ ...styles.th, flex: 1.2 }}>
                                        Lengan
                                    </Text>

                                    {personalColumns.map((col) => (
                                        <Text
                                            key={col}
                                            style={{ ...styles.th, flex: 2 }}
                                        >
                                            {col}
                                        </Text>
                                    ))}

                                </View>

                                {/* Body — tiap baris wrap={false} agar tidak terpotong di tengah */}
                                {order.personalData.map((person, index) => (

                                    <View
                                        key={person.id}
                                        wrap={false}
                                        minPresenceAhead={20}
                                        style={{
                                            ...styles.tableRow,
                                            backgroundColor:
                                                index % 2 === 0 ? "#ffffff" : "#fafafa",
                                            borderBottom:
                                                index === order.personalData.length - 1
                                                    ? "none"
                                                    : "1 solid #dddddd",
                                        }}
                                    >

                                        <Text style={{ ...styles.td, flex: 0.6 }}>
                                            {index + 1}
                                        </Text>

                                        <Text style={{ ...styles.td, flex: 1 }}>
                                            {person.ukuran ?? "-"}
                                        </Text>

                                        <Text style={{ ...styles.td, flex: 1.2 }}>
                                            {person.lengan ?? "-"}
                                        </Text>

                                        {personalColumns.map((col) => (
                                            <Text
                                                key={col}
                                                style={{ ...styles.td, flex: 2 }}
                                            >
                                                {person.fields?.[col] || "-"}
                                            </Text>
                                        ))}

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