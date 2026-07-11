import { Text, View } from "@react-pdf/renderer";

type Props = {
    items: {
        ukuran: string;
        lengan: string | null;
        qty: number;
    }[];
};

export default function SizeTable({ items }: Props) {

    if (items.length === 0) {
        return <Text>Tidak ada data ukuran.</Text>;
    }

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
            items
                .map((i) => i.ukuran.toUpperCase())
                .filter(
                    (u) => !defaultUkuran.includes(u)
                )
        ),
    ];

    const ukuranList = [
        ...defaultUkuran,
        ...customUkuran,
    ];

    const jenisLengan = [
        ...new Set(
            items.map(
                (i) => i.lengan ?? "Tanpa Keterangan"
            )
        ),
    ];

    return (
        <>
            {jenisLengan.map((lengan) => {

                const dataLengan = items.filter(
                    (i) =>
                        (i.lengan ??
                            "Tanpa Keterangan") === lengan
                );

                const totalLengan = dataLengan.reduce(
                    (a, b) => a + b.qty,
                    0
                );

                const half = Math.ceil(
                    ukuranList.length / 2
                );

                const leftColumn = ukuranList.slice(
                    0,
                    half
                );

                const rightColumn =
                    ukuranList.slice(half);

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
                                backgroundColor: "#F06A00",
                                padding: 6,
                                flexDirection: "row",
                                justifyContent:
                                    "space-between",
                            }}
                        >

                            <Text
                                style={{
                                    color: "#fff",
                                    fontWeight: "bold",
                                    fontSize: 11,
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
                                Total : {totalLengan} PCS
                            </Text>

                        </View>

                        {/* Header Table */}

                        <View
                            style={{
                                flexDirection: "row",
                                backgroundColor: "#EFEFEF",
                                borderBottom:
                                    "1 solid #cccccc",
                                paddingVertical: 6,
                            }}
                        >

                            <Text
                                style={{
                                    flex: 2,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                }}
                            >
                                Ukuran
                            </Text>

                            <Text
                                style={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                }}
                            >
                                Qty
                            </Text>

                            <Text
                                style={{
                                    flex: 2,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                }}
                            >
                                Ukuran
                            </Text>

                            <Text
                                style={{
                                    flex: 1,
                                    textAlign: "center",
                                    fontWeight: "bold",
                                }}
                            >
                                Qty
                            </Text>

                        </View>

                        {leftColumn.map(
                            (ukuran, index) => {

                                const kanan =
                                    rightColumn[index];

                                const itemKiri =
                                    dataLengan.find(
                                        (i) =>
                                            i.ukuran.toUpperCase() ===
                                            ukuran.toUpperCase()
                                    );

                                const itemKanan =
                                    kanan
                                        ? dataLengan.find(
                                            (i) =>
                                                i.ukuran.toUpperCase() ===
                                                kanan.toUpperCase()
                                        )
                                        : null;

                                return (

                                    <View
                                        key={ukuran}
                                        style={{
                                            flexDirection:
                                                "row",
                                            borderBottom:
                                                "1 solid #eeeeee",
                                            paddingVertical: 6,
                                        }}
                                    >

                                        <Text
                                            style={{
                                                flex: 2,
                                                textAlign:
                                                    "center",
                                            }}
                                        >
                                            {ukuran}
                                        </Text>

                                        <Text
                                            style={{
                                                flex: 1,
                                                textAlign:
                                                    "center",
                                                fontWeight:
                                                    "bold",
                                            }}
                                        >
                                            {itemKiri?.qty ??
                                                ""}
                                        </Text>

                                        <Text
                                            style={{
                                                flex: 2,
                                                textAlign:
                                                    "center",
                                            }}
                                        >
                                            {kanan ?? ""}
                                        </Text>

                                        <Text
                                            style={{
                                                flex: 1,
                                                textAlign:
                                                    "center",
                                                fontWeight:
                                                    "bold",
                                            }}
                                        >
                                            {itemKanan?.qty ??
                                                ""}
                                        </Text>

                                    </View>

                                );
                            }
                        )}

                    </View>

                );
            })}
        </>
    );
}