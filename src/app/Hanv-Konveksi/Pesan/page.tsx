
"use client";

import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import Footer from "@/app/components/Konveksi/footerKonveksi";
import CardJenisProduk from "@/app/components/Konveksi/cardJenisProduk";
import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle2, Plus, Send, X } from "lucide-react";
import WhatsappButton from "@/app/components/Konveksi/whatsappButton";
// import 
const defaultSizes = {
    XS: 0,
    S: 0,
    M: 0,
    L: 0,
    XL: 0,
    "2XL": 0,
    "3XL": 0,
    "4XL": 0,
    "5XL": 0,
};

export default function Pesan() {
    const [errors, setErrors] = useState<{ [key: string]: boolean }>({});

    const [enablePersonalData, setEnablePersonalData] = useState(false);

    const [columns, setColumns] = useState([
        "Nama",
    ]);

    const [newColumn, setNewColumn] = useState("");



    const [shortSleeve, setShortSleeve] = useState(defaultSizes);
    const [longSleeve, setLongSleeve] = useState(defaultSizes);
    const [sleeveless, setSleeveless] = useState(defaultSizes);

    const [confirmedShortSleeve, setConfirmedShortSleeve] =
        useState(defaultSizes);

    const [confirmedLongSleeve, setConfirmedLongSleeve] =
        useState(defaultSizes);

    const [confirmedSleeveless, setConfirmedSleeveless] =
        useState(defaultSizes);

    const [sizeConfirmed, setSizeConfirmed] = useState(false);

    const [jenisLengan, setJenisLengan] = useState<string[]>([]);

    const [customShort, setCustomShort] = useState<
        { name: string; qty: number }[]
    >([]);

    const [customLong, setCustomLong] = useState<
        { name: string; qty: number }[]
    >([]);

    const [customSleeveless, setCustomSleeveless] = useState<
        { name: string; qty: number }[]
    >([]);

    const calcTotal = (
        sizes: Record<string, number>,
        custom: { qty: number }[]
    ) => {
        const normal = Object.values(sizes).reduce(
            (a, b) => Number(a) + Number(b),
            0
        );

        const customTotal = custom.reduce(
            (a, b) => Number(a) + Number(b.qty),
            0
        );

        return normal + customTotal;
    };

    const totalPendek = useMemo(
        () => calcTotal(shortSleeve, customShort),
        [shortSleeve, customShort]
    );

    const totalPanjang = useMemo(
        () => calcTotal(longSleeve, customLong),
        [longSleeve, customLong]
    );

    const totalBolong = useMemo(
        () => calcTotal(sleeveless, customSleeveless),
        [sleeveless, customSleeveless]
    );



    const updateSize = (
        setter: any,
        data: any,
        key: string,
        value: string
    ) => {
        const number = value.replace(/\D/g, "");

        setter({
            ...data,
            [key]: number === "" ? 0 : Number(number),
        });
    };

    const generatedRows = useMemo(() => {
        const rows: {
            ukuran: string;
            lengan: string;
        }[] = [];

        const appendSizes = (
            sizes: Record<string, number>,
            lengan: string
        ) => {
            Object.entries(sizes).forEach(([size, qty]) => {
                const jumlah = Number(qty);

                for (let i = 0; i < jumlah; i++) {
                    rows.push({
                        ukuran: size,
                        lengan,
                    });
                }
            });
        };

        const appendCustomSizes = (
            customSizes: {
                name: string;
                qty: number;
            }[],
            lengan: string
        ) => {
            customSizes.forEach((item) => {
                for (let i = 0; i < item.qty; i++) {
                    rows.push({
                        ukuran: item.name,
                        lengan,
                    });
                }
            });
        };

        if (jenisLengan.includes("Pendek")) {
            appendSizes(confirmedShortSleeve, "Pendek");
            appendCustomSizes(customShort, "Pendek");
        }

        if (jenisLengan.includes("Panjang")) {
            appendSizes(confirmedLongSleeve, "Panjang");
            appendCustomSizes(customLong, "Panjang");
        }

        if (jenisLengan.includes("Bolong")) {
            appendSizes(confirmedSleeveless, "Bolong");
            appendCustomSizes(customSleeveless, "Bolong");
        }

        return rows;
    }, [
        confirmedShortSleeve,
        confirmedLongSleeve,
        confirmedSleeveless,
        customShort,
        customLong,
        customSleeveless,
        jenisLengan,
    ]);

    const jenisProduk = [
        {
            title: "T-SHIRT",
            image: "/katalog/tshirt/Kaos.png",
            items: ["Kaos", "Kaos Oversize", "Polo"],
        },
        {
            title: "PDH",
            image: "/katalog/PDH/PDH.png",
            items: ["PDH", "WorkShirt"],
        },
        {
            title: "SPORT",
            image: "/katalog/Sport/jersey.png",
            items: ["Jersey", "Jersey Basket", "Jersey Softball", "Seragam Silat"],
        },
        {
            title: "VEST",
            image: "/katalog/Vest/Vest.png",
            items: ["Vest"],
        },
        {
            title: "JAS",
            image: "/katalog/Jas/Jas Lab.png",
            items: ["Almamater", "Jas Laboratorium"],
        },
        {
            title: "JACKET",
            image: "/katalog/jaket/Boomber.png",
            items: [
                "Workjacket",
                "Hoodie",
                "Bomber",
                "Parka",
                "Coach Jacket",
                "Sweater",
                "Trucker",
                "Denim",
                "Sport Jacket",
                "Varsity",
            ],
        },
        {
            title: "MERCHS",
            image: "/katalog/merch/merchs.AVIF",
            items: [
                "Tumbler",
                "Totebag",
                "Lanyard + ID Card",
                "Gantungan Kunci",
                "Topi",
                "Gelang Karet",
            ],
        },
    ];

    const [kategoriAktif, setKategoriAktif] = useState("T-SHIRT");
    const [produkDipilih, setProdukDipilih] = useState("");

    const selectedKategori = jenisProduk.find(
        (item) => item.title === kategoriAktif
    );

    const isMerchs = kategoriAktif === "MERCHS";



    useEffect(() => {
        if (isMerchs) {
            setJenisLengan([]);
        }
    }, [isMerchs]);

    const [qtyMerch, setQtyMerch] = useState(0);

    useEffect(() => {
        if (!enablePersonalData) return;

        setPersonalData((prev) => {
            // =========================
            // MERCHANDISE
            // =========================
            if (isMerchs) {
                return Array.from({ length: qtyMerch }, (_, i) => {
                    const oldItem = prev[i];

                    return {
                        itemIndex: i,
                        ukuran: oldItem?.ukuran ?? null,
                        lengan: oldItem?.lengan ?? null,
                        fields: Object.fromEntries(
                            columns.map((col) => [
                                col,
                                oldItem?.fields?.[col] ?? "",
                            ])
                        ),
                    };
                });
            }

            // =========================
            // PAKAIAN
            // =========================

            return generatedRows.map((row, i) => {
                const oldItem = prev[i];

                return {
                    itemIndex: i,
                    ukuran: row.ukuran,
                    lengan: row.lengan,

                    fields: Object.fromEntries(
                        columns.map((col) => [
                            col,
                            oldItem?.fields?.[col] ?? "",
                        ])
                    ),
                };
            });
        });
    }, [
        generatedRows,
        qtyMerch,
        enablePersonalData,
        isMerchs,
        columns,
    ]);

    const updatePersonalData = (
        index: number,
        field: string,
        value: string
    ) => {
        setPersonalData(prev =>
            prev.map((item, i) =>
                i === index
                    ? {
                        ...item,
                        fields: {
                            ...Object.fromEntries(
                                columns.map(col => [
                                    col,
                                    item.fields?.[col] ?? "",
                                ])
                            ),
                            [field]: value,
                        },
                    }
                    : item
            )
        );
    };

    const toggleLengan = (item: string) => {
        if (jenisLengan.includes(item)) {

            if (item === "Pendek") {
                setShortSleeve({ ...defaultSizes });
                setCustomShort([]);
            }

            if (item === "Panjang") {
                setLongSleeve({ ...defaultSizes });
                setCustomLong([]);
            }

            if (item === "Bolong") {
                setSleeveless({ ...defaultSizes });
                setCustomSleeveless([]);
            }

            setJenisLengan((prev) => prev.filter((i) => i !== item));

        } else {

            setJenisLengan((prev) => [...prev, item]);

        }
    };

    const grandTotal = isMerchs
        ? qtyMerch
        : totalPendek + totalPanjang + totalBolong;


    const [personalData, setPersonalData] = useState<any[]>([]);

    const [formData, setFormData] = useState({
        namaPemesan: "",
        namaInstansi: "",
        nomorTelepon: "",
        sablonBordir: "",
        kodeWarna: "",
        jenisFont: "",
        kancing: "",
        resleting: "",
        furing: "",
        kantong: "",
        linkDesain: "",
        keterangan: "",
        bahan: "",
        deadline: "",
    });

    const handleInputChange = (
        field: keyof typeof formData,
        value: string
    ) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const buildItems = () => {
        const result: any[] = [];

        const pushItems = (
            sizes: Record<string, number>,
            lengan: string
        ) => {
            Object.entries(sizes).forEach(([ukuran, qty]) => {
                const jumlah = Number(qty);

                if (jumlah > 0) {
                    result.push({
                        ukuran,
                        qty: jumlah,
                        lengan,
                    });
                }
            });
        };

        const pushCustom = (
            custom: { name: string; qty: number }[],
            lengan: string
        ) => {
            custom.forEach((item) => {
                if (item.name.trim() !== "" && item.qty > 0) {
                    result.push({
                        ukuran: item.name,
                        qty: item.qty,
                        lengan,
                    });
                }
            });
        };

        if (jenisLengan.includes("Pendek")) {
            pushItems(shortSleeve, "Pendek");
            pushCustom(customShort, "Pendek");
        }

        if (jenisLengan.includes("Panjang")) {
            pushItems(longSleeve, "Panjang");
            pushCustom(customLong, "Panjang");
        }

        if (jenisLengan.includes("Bolong")) {
            pushItems(sleeveless, "Bolong");
            pushCustom(customSleeveless, "Bolong");
        }

        return result;
    };

    const resetForm = () => {
        // Form utama
        setFormData({
            namaPemesan: "",
            namaInstansi: "",
            nomorTelepon: "",
            sablonBordir: "",
            kodeWarna: "",
            jenisFont: "",
            kancing: "",
            resleting: "",
            furing: "",
            kantong: "",
            linkDesain: "",
            keterangan: "",
            bahan: "",
            deadline: "",
        });

        // Produk
        setKategoriAktif("T-SHIRT");
        setProdukDipilih("");

        // Lengan
        setJenisLengan([]);

        // Ukuran default
        setShortSleeve({ ...defaultSizes });
        setLongSleeve({ ...defaultSizes });
        setSleeveless({ ...defaultSizes });

        setConfirmedShortSleeve({ ...defaultSizes });
        setConfirmedLongSleeve({ ...defaultSizes });
        setConfirmedSleeveless({ ...defaultSizes });
        setSizeConfirmed(false);

        // Ukuran custom
        setCustomShort([]);
        setCustomLong([]);
        setCustomSleeveless([]);

        // Merch
        setQtyMerch(0);

        // Data tambahan
        setEnablePersonalData(false);
        setColumns([
            "Nama",
            "Nomor",
            "Jabatan",
        ]);

        setNewColumn("");
        setPersonalData([]);
    };

    const [showConfirm, setShowConfirm] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);


    const handleSubmit = async () => {
        setIsSubmitting(true);

        try {
            const body = {
                ...formData,
                kategori: kategoriAktif,
                produk: produkDipilih,
                qtyMerch,
                items: buildItems(),
                personalData: enablePersonalData ? personalData : [],
            };

            const res = await fetch("/api/order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            });

            const data = await res.json();

            console.log(data);

            resetForm();
            setShowConfirm(false);

            alert("Pesanan berhasil dikirim!");
        } catch (err) {
            console.error(err);
            alert("Terjadi kesalahan.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const confirmSizes = () => {
        setConfirmedShortSleeve({ ...shortSleeve });
        setConfirmedLongSleeve({ ...longSleeve });
        setConfirmedSleeveless({ ...sleeveless });

        setSizeConfirmed(true);
    };


    return (
        <>
            <NavbarKonveksi />
            <main className="bg-[#fafafa] min-h-screen pt-24 pb-10 px-2 md:px-10 lg:px-32 flex flex-col items-center">

                <div className="text-center mb-10 max-w-2xl">
                    <h1 className="text-[#1e1e1e] text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                        Formulir Pemesanan
                    </h1>
                    <p className="text-xs md:text-base text-[#6b6b6b] mt-3">
                        Lengkapi formulir di bawah ini dengan detail, tim kami akan menghubungi Anda segera setelah pesanan diterima.
                    </p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();

                        const newErrors: { [key: string]: boolean } = {
                            namaPemesan: !formData.namaPemesan.trim(),
                            namaInstansi: !formData.namaInstansi.trim(),
                            nomorTelepon: !formData.nomorTelepon.trim(),
                            produkDipilih: !produkDipilih.trim(),
                        };

                        setErrors(newErrors);

                        const hasError = Object.values(newErrors).some(Boolean);

                        if (hasError) {
                            alert("Nama Pemesan, Nama Instansi, dan Nomor Telepon wajib diisi!");
                            return;
                        }

                        setShowConfirm(true);
                    }}
                    className="w-full max-w-5xl space-y-6"
                >
                    {/* ===== STEP 1: JENIS PRODUK ===== */}
                    <section className="bg-white rounded-2xl border border-[#eee] shadow-sm p-2 md:p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#E96209] text-white font-bold text-sm shrink-0">
                                1
                            </div>
                            <div>
                                <h2 className="text-lg md:text-xl font-bold text-[#1e1e1e]">
                                    Pilih Jenis Produk
                                </h2>
                                <p className="text-xs md:text-sm text-[#6b6b6b]">
                                    Tentukan kategori dan produk yang ingin Anda pesan
                                </p>
                            </div>
                        </div>

                        {/* KATEGORI */}
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
                            {jenisProduk.map((kategori) => (
                                <button
                                    key={kategori.title}
                                    type="button"
                                    onClick={() => setKategoriAktif(kategori.title)}
                                    className={`overflow-hidden rounded-xl cursor-pointer border-2 transition-all duration-200
                                    ${kategoriAktif === kategori.title
                                            ? "border-[#E96209] shadow-lg scale-[1.02]"
                                            : "border-[#eee] hover:border-[#E96209]/40 hover:scale-[1.02]"
                                        }`}
                                >
                                    <div className="relative h-20 md:h-28">
                                        <Image
                                            src={kategori.image}
                                            alt={kategori.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    <div
                                        className={`p-2 text-center text-[11px] md:text-sm font-semibold transition-colors
                                        ${kategoriAktif === kategori.title
                                                ? "bg-[#E96209] text-white"
                                                : "bg-white text-[#3f3f3f]"
                                            }`}
                                    >
                                        {kategori.title}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* PRODUK */}
                        <div className="mt-8">
                            <h3 className="font-semibold text-sm md:text-base text-[#1e1e1e] mb-3">
                                Pilih Produk
                                {errors.produkDipilih && (
                                    <span className="text-red-500"> *wajib dipilih</span>
                                )}
                            </h3>

                            <div
                                className={`flex flex-wrap gap-2.5 md:gap-3 rounded-xl p-2 transition ${errors.produkDipilih ? "ring-2 ring-red-500" : ""}`}
                            >
                                {selectedKategori?.items.map((item) => (
                                    <label key={item} className="cursor-pointer">
                                        <input
                                            type="radio"
                                            name="produk"
                                            value={item}
                                            checked={produkDipilih === item}
                                            onChange={() => {
                                                setProdukDipilih(item);
                                                setErrors((prev) => ({ ...prev, produkDipilih: false }));
                                            }}
                                            className="hidden peer"
                                        />

                                        <div
                                            className="border-2 border-[#eee] rounded-xl px-4 py-2.5 text-center min-w-10 text-xs md:text-sm font-medium
                                        transition-all duration-200
                                        hover:border-[#E96209]/40
                                        peer-checked:bg-[#E96209]
                                        peer-checked:text-white
                                        peer-checked:border-[#E96209]
                                        peer-checked:shadow-md"
                                        >
                                            {item}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ===== STEP 2: DETAIL PEMESANAN ===== */}
                    <section className="bg-white rounded-2xl border border-[#eee] shadow-sm p-2 md:p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#E96209] text-white font-bold text-sm shrink-0">
                                2
                            </div>
                            <div>
                                <h2 className="text-lg md:text-xl font-bold text-[#1e1e1e]">
                                    Detail Pemesanan
                                </h2>
                                <p className="text-xs md:text-sm text-[#6b6b6b]">
                                    Isi data pemesan dan spesifikasi desain produk
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <Input
                                label="Nama Pemesan"
                                value={formData.namaPemesan}
                                onChange={(v) => handleInputChange("namaPemesan", v)}
                                error={errors.namaPemesan}
                            />
                            <Input
                                label="Nama Instansi"
                                value={formData.namaInstansi}
                                onChange={(v) => handleInputChange("namaInstansi", v)}
                                error={errors.namaInstansi}
                            />

                            <Input
                                label="Nomor Telepon Pemesan"
                                value={formData.nomorTelepon}
                                onChange={(v) => handleInputChange("nomorTelepon", v)}
                                error={errors.nomorTelepon}
                            />
                            <Select
                                label="Sablon / Bordir"
                                options={["Sablon", "Bordir", "Tidak"]}
                                value={formData.sablonBordir}
                                onChange={(v) => handleInputChange("sablonBordir", v)}
                            />
                            <Input
                                label="Bahan"
                                value={formData.bahan}
                                onChange={(v) => handleInputChange("bahan", v)}
                            />

                            <Input
                                label="Kode Warna"
                                value={formData.kodeWarna}
                                onChange={(v) => handleInputChange("kodeWarna", v)}
                            />
                            <Input
                                label="Jenis Font"
                                value={formData.jenisFont}
                                onChange={(v) => handleInputChange("jenisFont", v)}
                            />

                            <Input
                                label="Jenis Kancing (Jika Ada)"
                                value={formData.kancing}
                                onChange={(v) => handleInputChange("kancing", v)}
                            />
                            <Input
                                label="Jenis Resleting (Jika Ada)"
                                value={formData.resleting}
                                onChange={(v) => handleInputChange("resleting", v)}
                            />

                            <Input
                                label="Jenis Furing (Jika Ada)"
                                value={formData.furing}
                                onChange={(v) => handleInputChange("furing", v)}
                            />
                            <Input
                                label="Jenis Kantong (Jika Ada)"
                                value={formData.kantong}
                                onChange={(v) => handleInputChange("kantong", v)}
                            />
                        </div>

                        <div className="mt-5">
                            <Input
                                label="Link Desain (Gdrive)"
                                value={formData.linkDesain}
                                onChange={(v) => handleInputChange("linkDesain", v)}
                            />
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-sm font-semibold text-[#1e1e1e]">
                                Deadline
                            </label>
                            <input
                                type="date"
                                className="w-full rounded-xl border border-[#ddd] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E96209]/40 focus:border-[#E96209] transition"
                                value={formData.deadline}
                                onChange={(e) => handleInputChange("deadline", e.target.value)}
                            />
                        </div>


                        <div className="mt-5">
                            <label className="mb-2 block text-sm font-semibold text-[#1e1e1e]">
                                Keterangan
                            </label>

                            <textarea
                                rows={4}
                                value={formData.keterangan}
                                onChange={(e) => handleInputChange("keterangan", e.target.value)}
                                placeholder="Tambahkan catatan khusus untuk pesanan Anda..."
                                className="w-full rounded-xl border border-[#ddd] p-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#E96209]/40 focus:border-[#E96209] transition"
                            />
                        </div>
                    </section>

                    {/* ===== STEP 3: JUMLAH & UKURAN ===== */}
                    <section className="bg-white rounded-2xl border border-[#eee] shadow-sm p-2 md:p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#E96209] text-white font-bold text-sm shrink-0">
                                3
                            </div>
                            <div>
                                <h2 className="text-lg md:text-xl font-bold text-[#1e1e1e]">
                                    {isMerchs ? "Jumlah Pesanan" : "Jenis Lengan & Ukuran"}
                                </h2>
                                <p className="text-xs md:text-sm text-[#6b6b6b]">
                                    {isMerchs
                                        ? "Masukkan jumlah merchandise yang ingin dipesan"
                                        : "Pilih jenis lengan lalu tentukan jumlah per ukuran"}
                                </p>
                            </div>
                        </div>

                        {isMerchs ? (
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#1e1e1e]">
                                    Jumlah
                                </label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    value={qtyMerch}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/\D/g, "");
                                        setQtyMerch(value === "" ? 0 : Number(value));
                                    }}
                                    className="w-full md:w-64 rounded-xl border border-[#ddd] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E96209]/40 focus:border-[#E96209] transition"
                                    placeholder="Masukkan jumlah"
                                />
                            </div>
                        ) : (
                            <>
                                <div className="flex flex-wrap gap-3 mb-6">
                                    {["Pendek", "Panjang", "Bolong"].map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => toggleLengan(item)}
                                            className={`px-5 py-2.5 rounded-xl border-2 text-sm font-medium transition-all duration-200 cursor-pointer
                                            ${jenisLengan.includes(item)
                                                    ? "bg-[#E96209] text-white border-[#E96209] shadow-md"
                                                    : "bg-white border-[#eee] text-[#3f3f3f] hover:border-[#E96209]/40"
                                                }`}
                                        >
                                            Lengan {item}
                                        </button>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {jenisLengan.includes("Pendek") && (
                                        <SizeCard
                                            title="Lengan Pendek"
                                            sizes={shortSleeve}
                                            setSizes={setShortSleeve}
                                            custom={customShort}
                                            setCustom={setCustomShort}
                                            total={totalPendek}
                                        />
                                    )}

                                    {jenisLengan.includes("Panjang") && (
                                        <SizeCard
                                            title="Lengan Panjang"
                                            sizes={longSleeve}
                                            setSizes={setLongSleeve}
                                            custom={customLong}
                                            setCustom={setCustomLong}
                                            total={totalPanjang}
                                        />
                                    )}

                                    {jenisLengan.includes("Bolong") && (
                                        <SizeCard
                                            title="Lengan Bolong"
                                            sizes={sleeveless}
                                            setSizes={setSleeveless}
                                            custom={customSleeveless}
                                            setCustom={setCustomSleeveless}
                                            total={totalBolong}
                                        />
                                    )}
                                </div>
                                <div className="mt-5 flex justify-end">
                                    <button
                                        type="button"
                                        onClick={confirmSizes}
                                        className="flex items-center gap-2 rounded-xl bg-[#E96209] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#c9530a] hover:scale-105"
                                    >
                                        <CheckCircle2 className="w-4 h-4" />
                                        Konfirmasi Ukuran
                                    </button>
                                </div>
                            </>
                        )}

                        <div className="mt-6 flex items-center justify-between rounded-xl bg-[#1e1e1e] px-5 py-4">
                            <span className="text-white/70 text-xs md:text-sm font-medium uppercase tracking-wide">
                                Total Seluruh
                            </span>
                            <span className="text-[#E96209] text-xl md:text-2xl font-bold">
                                {grandTotal}
                            </span>
                        </div>
                    </section>

                    {/* ===== STEP 4: DATA TAMBAHAN (OPSIONAL) ===== */}
                    <section className="bg-white rounded-2xl border border-[#eee] shadow-sm p-2 md:p-8">
                        <div className="flex items-center justify-between flex-wrap gap-4 mb-2">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#E96209] text-white font-bold text-sm shrink-0">
                                    4
                                </div>
                                <div>
                                    <h2 className="text-lg md:text-xl font-bold text-[#1e1e1e]">
                                        {isMerchs ? "Data Tambahan Merchandise" : "Tambahan Untuk Pakaian"}
                                    </h2>
                                    <p className="text-xs md:text-sm text-[#6b6b6b]">
                                        Opsional — misalnya nama, NIM, atau data personalisasi lainnya
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    if (enablePersonalData) {
                                        setEnablePersonalData(false);
                                        setPersonalData([]);
                                    } else {
                                        setEnablePersonalData(true);
                                    }
                                }}
                                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-105 cursor-pointer shrink-0
                                ${enablePersonalData ? "bg-red-500 hover:bg-red-600" : "bg-[#E96209] hover:bg-[#c9530a]"}`}
                            >
                                {enablePersonalData ? (
                                    <>
                                        <X className="w-4 h-4" /> Nonaktifkan
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle2 className="w-4 h-4" /> Aktifkan
                                    </>
                                )}
                            </button>
                        </div>

                        {enablePersonalData && (
                            <div className="mt-5 pt-5 border-t border-[#eee]">
                                <div className="flex flex-wrap gap-3 mb-4">
                                    {columns.map((col, index) => (
                                        <label
                                            key={col}
                                            className="flex items-center gap-2 bg-[#fafafa] border border-[#eee] rounded-lg px-3 py-2 text-sm"
                                        >
                                            <input
                                                type="checkbox"
                                                checked
                                                onChange={() =>
                                                    setColumns((prev) => prev.filter((_, i) => i !== index))
                                                }
                                                className="accent-[#E96209]"
                                            />
                                            {col}
                                        </label>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-2">
                                    <input
                                        value={newColumn}
                                        onChange={(e) => setNewColumn(e.target.value)}
                                        placeholder="Nama kolom baru, contoh: NIM"
                                        className="border border-[#ddd] rounded-lg p-2.5 text-sm flex-1 min-w-0 sm:min-w-48 focus:outline-none focus:ring-2 focus:ring-[#E96209]/40 focus:border-[#E96209] transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (newColumn.trim() && !columns.includes(newColumn.trim())) {
                                                setColumns((prev) => [...prev, newColumn.trim()]);
                                                setNewColumn("");
                                            }
                                        }}
                                        className="cursor-pointer flex items-center justify-center gap-1.5 bg-[#1e1e1e] hover:bg-[#333333] text-white px-4 py-2.5 sm:py-0 rounded-lg text-sm font-semibold transition-colors w-full sm:w-auto"
                                    >
                                        <Plus className="w-4 h-4" /> Tambah
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TABLE - Non Merchs */}
                        {!isMerchs && enablePersonalData && (
                            <div className="mt-6 overflow-x-auto rounded-xl border border-[#eee]">
                                <table className="min-w-full text-sm border-collapse">
                                    <thead className="bg-[#E96209] text-white">
                                        <tr>
                                            <th className="p-3 font-semibold sticky left-0 bg-[#E96209] min-w-12.5">No</th>
                                            <th className="p-3 font-semibold min-w-30">Lengan</th>
                                            <th className="p-3 font-semibold min-w-27.5">Ukuran</th>

                                            {columns.map((col) => (
                                                <th className="p-3 font-semibold min-w-35" key={col}>
                                                    {col}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {generatedRows.map((row, i) => (
                                            <tr key={i} className="even:bg-[#fafafa]">
                                                <td className="border-t border-[#eee] p-3 text-center text-[#6b6b6b] sticky left-0 bg-inherit min-w-12.5">
                                                    {i + 1}
                                                </td>

                                                <td className="border-t border-[#eee] p-2 min-w-30">
                                                    <input
                                                        value={row.lengan}
                                                        readOnly
                                                        className="w-full bg-transparent text-[#6b6b6b] p-2 text-sm"
                                                    />
                                                </td>

                                                <td className="border-t border-[#eee] p-2 min-w-27.5">
                                                    <input
                                                        value={row.ukuran}
                                                        readOnly
                                                        className="w-full bg-transparent text-[#6b6b6b] p-2 text-sm"
                                                    />
                                                </td>

                                                {columns.map((col) => (
                                                    <td key={col} className="border-t border-[#eee] p-2 min-w-35">
                                                        <input
                                                            value={personalData[i]?.fields?.[col] ?? ""}
                                                            onChange={(e) => updatePersonalData(i, col, e.target.value)}
                                                            className="w-full rounded-lg border border-transparent p-2 text-sm outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/30 focus:bg-white"
                                                            placeholder="-"
                                                        />
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* TABLE - Merchs */}
                        {isMerchs && enablePersonalData && (
                            <div className="mt-6 overflow-x-auto rounded-xl border border-[#eee]">
                                <table className="min-w-full text-sm border-collapse">
                                    <thead className="bg-[#E96209] text-white">
                                        <tr>
                                            <th className="p-3 font-semibold sticky left-0 bg-[#E96209] min-w-12.5">No</th>

                                            {columns.map((col) => (
                                                <th key={col} className="p-3 font-semibold min-w-35">
                                                    {col}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {Array.from({ length: qtyMerch }).map((_, i) => (
                                            <tr key={i} className="even:bg-[#fafafa]">
                                                <td className="border-t border-[#eee] p-3 text-center text-[#6b6b6b] sticky left-0 bg-inherit min-w-12.5">
                                                    {i + 1}
                                                </td>

                                                {columns.map((col) => (
                                                    <td key={col} className="border-t border-[#eee] p-2 min-w-35">
                                                        <input
                                                            value={personalData[i]?.fields?.[col] ?? ""}
                                                            onChange={(e) => updatePersonalData(i, col, e.target.value)}
                                                            className="w-full rounded-lg border border-transparent p-2 text-sm outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/30 focus:bg-white"
                                                            placeholder="-"
                                                        />
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="mx-auto flex items-center gap-2 hover:scale-105 cursor-pointer rounded-xl bg-[#E96209] hover:bg-[#c9530a] px-10 py-4 font-bold text-white shadow-lg transition-all duration-200"
                    >
                        <Send className="w-4 h-4" />
                        KIRIM FORM PEMESANAN
                    </button>
                </form>

                {/* MODAL KONFIRMASI */}
                {showConfirm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#E96209]/10 mb-4">
                                <CheckCircle2 className="w-6 h-6 text-[#E96209]" />
                            </div>

                            <h2 className="text-xl md:text-2xl font-bold text-[#1e1e1e]">
                                Konfirmasi Pesanan
                            </h2>

                            <p className="mt-2 text-sm md:text-base text-[#6b6b6b]">
                                Apakah Anda yakin ingin mengirim formulir pemesanan ini? Pastikan semua data sudah benar.
                            </p>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm(false)}
                                    className="rounded-xl border border-[#ddd] px-5 py-2.5 text-sm font-semibold text-[#3f3f3f] hover:bg-[#fafafa] transition-colors"
                                    disabled={isSubmitting}
                                >
                                    Batal
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="rounded-xl bg-[#E96209] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c9530a] disabled:opacity-50 transition-colors"
                                >
                                    {isSubmitting ? "Mengirim..." : "Ya, Kirim"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                <WhatsappButton phoneNumber="6285178498346" message="Halo, saya ingin bertanya tentang HANV Konveksi" />
            </main>
            <Footer />
        </>
    );
}

function Input({
    label,
    value,
    onChange,
    type = "text",
    error = false,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    error?: boolean;
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-[#1e1e1e]">
                {label}
                {error && <span className="text-red-500"> *wajib diisi</span>}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border border-[#ddd] p-3 text-sm text-[#1e1e1e] outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/40"
            />
        </div>
    );
}

function Select({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: string[];
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-[#1e1e1e]">
                {label}
            </label>

            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border border-[#ddd] p-3 text-sm text-[#1e1e1e] outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/40"
            >
                <option value="">Pilih</option>

                {options.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>
        </div>
    );
}

function SizeCard({
    title,
    sizes,
    setSizes,
    custom,
    setCustom,
    total,
}: any) {
    return (
        <div className="rounded-2xl border border-[#eee] bg-[#fafafa] p-5 shadow-sm">
            <h3 className="mb-4 text-center text-base font-bold text-[#1e1e1e]">
                {title}
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {Object.keys(sizes).map((size) => (
                    <div
                        key={size}
                        className="flex items-center gap-2"
                    >
                        <span className="w-12 text-sm font-semibold text-[#3f3f3f]">
                            {size}
                        </span>

                        <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            value={sizes[size]}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, "");

                                setSizes({
                                    ...sizes,
                                    [size]: value === "" ? 0 : Number(value),
                                });
                            }}
                            className="w-full rounded-lg border border-[#ddd] bg-white p-2 text-sm outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/40"
                        />
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={() =>
                    setCustom([
                        ...custom,
                        { name: "", qty: 0 },
                    ])
                }
                className="mt-4 flex items-center gap-1.5 rounded-lg bg-[#1e1e1e] px-4 py-2 text-xs md:text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-[#333333] cursor-pointer"
            >
                <span className="text-base leading-none">+</span> Custom
            </button>

            {custom.map((item: any, idx: number) => (
                <div
                    key={idx}
                    className="mt-2 flex items-center gap-2"
                >
                    <input
                        placeholder="Ukuran"
                        value={item.name}
                        onChange={(e) => {
                            const updated = [...custom];
                            updated[idx].name =
                                e.target.value;
                            setCustom(updated);
                        }}
                        className="flex-1 rounded-lg border border-[#ddd] bg-white p-2 text-sm outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/40"
                    />

                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="Qty"
                        value={item.qty}
                        onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");

                            const updated = [...custom];
                            updated[idx].qty = value === "" ? 0 : Number(value);

                            setCustom(updated);
                        }}
                        className="w-20 rounded-lg border border-[#ddd] bg-white p-2 text-sm outline-none transition focus:border-[#E96209] focus:ring-2 focus:ring-[#E96209]/40"
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setCustom(
                                custom.filter(
                                    (_: any, i: number) => i !== idx
                                )
                            )
                        }
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-red-500 text-sm font-bold text-white transition-all duration-200 hover:scale-105 hover:bg-red-600"
                        title="Hapus ukuran"
                    >
                        ✕
                    </button>
                </div>
            ))}

            <div className="mt-5 rounded-lg bg-[#E96209] p-3 text-center text-sm font-bold text-white">
                TOTAL : {total}
            </div>
        </div>
    );
}