import {
    Document,
    Page,
    Text,
    View,
    Image,
    StyleSheet,
} from "@react-pdf/renderer";

type Props = {
    order: any;
    desainProduk: string;
    detailBordir: string;
    sizeCard: string;
};

const styles = StyleSheet.create({
    page: {
        padding: 30,
        fontFamily: "Helvetica",
        fontSize: 11,
    },

    title: {
        fontSize: 22,
        textAlign: "center",
        fontWeight: "bold",
        marginBottom: 5,
    },

    subtitle: {
        fontSize: 11,
        textAlign: "center",
        color: "#666",
        marginBottom: 25,
    },

    section: {
        border: "1 solid #cccccc",
        marginBottom: 18,
    },

    header: {
        backgroundColor: "#F06A00",
        color: "#fff",
        padding: 8,
        fontWeight: "bold",
        fontSize: 12,
    },

    body: {
        padding: 12,
    },

    row: {
        flexDirection: "row",
        marginBottom: 8,
    },

    label: {
        width: 130,
        fontWeight: "bold",
    },

    value: {
        flex: 1,
    },

    image: {
        width: "100%",
        height: 650,
        objectFit: "contain",
    },

    emptyImage: {
        height: 650,
        border: "1 dashed #999",
        justifyContent: "center",
        alignItems: "center",
    },

    emptyText: {
        color: "#888",
        fontSize: 16,
    },
});

function ImageSection({
    title,
    image,
}: {
    title: string;
    image: string;
}) {
    return (
        <Page size="A4" style={styles.page}>
            <Text style={styles.title}>{title}</Text>

            <View style={styles.section}>
                <Text style={styles.header}>{title}</Text>

                <View style={styles.body}>
                    {image ? (
                        <Image
                            src={image}
                            style={styles.image}
                        />
                    ) : (
                        <View style={styles.emptyImage}>
                            <Text style={styles.emptyText}>
                                Belum ada gambar
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </Page>
    );
}

export default function SpkPdf({
    order,
    desainProduk,
    detailBordir,
    sizeCard,
}: Props) {

    const totalQty = order.qtyMerch
        ? order.qtyMerch
        : order.items.reduce(
            (a: number, b: any) => a + b.qty,
            0
        );

    return (
        <Document>

            {/* ================= HALAMAN 1 ================= */}

            <Page size="A4" style={styles.page}>

                <Text style={styles.title}>
                    SURAT PERINTAH KERJA
                </Text>

                <Text style={styles.subtitle}>
                    HANV KONVEKSI
                </Text>

                <View style={styles.section}>

                    <Text style={styles.header}>
                        INFORMASI PRODUK
                    </Text>

                    <View style={styles.body}>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Nama Pemesan
                            </Text>

                            <Text style={styles.value}>
                                {order.namaPemesan}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Instansi
                            </Text>

                            <Text style={styles.value}>
                                {order.namaInstansi ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Produk
                            </Text>

                            <Text style={styles.value}>
                                {order.produk}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Kategori
                            </Text>

                            <Text style={styles.value}>
                                {order.kategori}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Sablon / Bordir
                            </Text>

                            <Text style={styles.value}>
                                {order.sablonBordir}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Total Qty
                            </Text>

                            <Text style={styles.value}>
                                {totalQty} PCS
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Kode Warna
                            </Text>

                            <Text style={styles.value}>
                                {order.kodeWarna ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Jenis Font
                            </Text>

                            <Text style={styles.value}>
                                {order.jenisFont ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Kancing
                            </Text>

                            <Text style={styles.value}>
                                {order.kancing ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Resleting
                            </Text>

                            <Text style={styles.value}>
                                {order.resleting ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Furing
                            </Text>

                            <Text style={styles.value}>
                                {order.furing ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Kantong
                            </Text>

                            <Text style={styles.value}>
                                {order.kantong ?? "-"}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>
                                Keterangan
                            </Text>

                            <Text style={styles.value}>
                                {order.keterangan ?? "-"}
                            </Text>
                        </View>

                    </View>

                </View>

            </Page>

            {/* ================= HALAMAN 2 ================= */}

            <ImageSection
                title="DESAIN PRODUK"
                image={desainProduk}
            />

            {/* ================= HALAMAN 3 ================= */}

            <ImageSection
                title="DETAIL BORDIR"
                image={detailBordir}
            />

            {/* ================= HALAMAN 4 ================= */}

            <ImageSection
                title="SIZE CARD"
                image={sizeCard}
            />

        </Document>
    );
}