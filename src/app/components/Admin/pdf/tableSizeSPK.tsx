import { Text, View } from "@react-pdf/renderer";

type Props = {
    items: {
        ukuran: string;
        lengan: string | null;
        qty: number;
    }[];
};

export default function SizeTableSPK({ items }: Props) {

    if (items.length === 0) {
        return <Text>Tidak ada data ukuran.</Text>;
    }

    const defaultUkuran = [
        "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL",
    ];

    const customUkuran = [
        ...new Set(
            items
                .map((i) => i.ukuran.toUpperCase())
                .filter((u) => !defaultUkuran.includes(u))
        ),
    ];

    const ukuranList = [...defaultUkuran, ...customUkuran];

    const jenisLengan = [
        ...new Set(items.map((i) => i.lengan ?? "Tanpa Keterangan")),
    ];

    return (
        <View
            style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "flex-start",
                width: "100%",
                gap: 3,
            }}
        >
            {jenisLengan.map((lengan) => {

                const dataLengan = items.filter(
                    (i) => (i.lengan ?? "Tanpa Keterangan") === lengan
                );

                const totalLengan = dataLengan.reduce((a, b) => a + b.qty, 0);

                const half = Math.ceil(ukuranList.length / 2);
                const leftColumn = ukuranList.slice(0, half);
                const rightColumn = ukuranList.slice(half);

                return (
                    <View
                        key={lengan}
                        style={{
                            width: "100%",
                            border: "1 solid #cccccc",
                            marginBottom: 10,
                        }}
                    >
                        {/* Header — hanya nama lengan */}
                        <View
                            style={{
                                backgroundColor: "#ff6622",
                                padding: 6,
                            }}
                        >
                            <Text
                                style={{
                                    color: "#fff",
                                    fontWeight: "bold",
                                    fontSize: 10,
                                }}
                            >
                                Lengan {lengan}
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
                                    <Text style={{ flex: 2, textAlign: "center", fontSize: 10 }}>
                                        {ukuran}
                                    </Text>

                                    <Text
                                        style={{
                                            flex: 1,
                                            textAlign: "center",
                                            fontWeight: "bold",
                                            fontSize: 10,
                                        }}
                                    >
                                        {itemKiri?.qty ?? ""}
                                    </Text>

                                    <Text style={{ flex: 2, textAlign: "center", fontSize: 10 }}>
                                        {kanan ?? ""}
                                    </Text>

                                    <Text
                                        style={{
                                            flex: 1,
                                            textAlign: "center",
                                            fontWeight: "bold",
                                            fontSize: 10,
                                        }}
                                    >
                                        {itemKanan?.qty ?? ""}
                                    </Text>
                                </View>
                            );
                        })}

                        {/* TOTAL — di paling bawah, setelah semua baris tabel */}
                        <View
                            style={{
                                backgroundColor: "#fff4ec",
                                padding: 6,
                                borderTop: "1 solid #ff6622",
                            }}
                        >
                            <Text
                                style={{
                                    color: "#ff6622",
                                    fontWeight: "bold",
                                    fontSize: 11,
                                    textAlign: "right",
                                }}
                            >
                                Total : {totalLengan} PCS
                            </Text>
                        </View>
                    </View>
                );
            })}
        </View>
    );
}