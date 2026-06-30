
"use client";

import NavbarKonveksi from "@/app/components/Konveksi/navbarKonveksi";
import Footer from "@/app/components/Konveksi/footerKonveksi";
import CardJenisProduk from "@/app/components/Konveksi/cardJenisProduk";
import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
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

    const [enablePersonalData, setEnablePersonalData] = useState(false);

    const [showNama, setShowNama] = useState(true);
    const [showNomor, setShowNomor] = useState(true);
    const [showJabatan, setShowJabatan] = useState(true);



    const [shortSleeve, setShortSleeve] = useState(defaultSizes);
    const [longSleeve, setLongSleeve] = useState(defaultSizes);
    const [sleeveless, setSleeveless] = useState(defaultSizes);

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
        const normal = Object.values(sizes).reduce((a, b) => a + b, 0);

        const customTotal = custom.reduce((a, b) => a + b.qty, 0);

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
        setter({
            ...data,
            [key]: Number(value) || 0,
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
                for (let i = 0; i < qty; i++) {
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
            appendSizes(shortSleeve, "Pendek");
            appendCustomSizes(customShort, "Pendek");
        }

        if (jenisLengan.includes("Panjang")) {
            appendSizes(longSleeve, "Panjang");
            appendCustomSizes(customLong, "Panjang");
        }

        if (jenisLengan.includes("Bolong")) {
            appendSizes(sleeveless, "Bolong");
            appendCustomSizes(customSleeveless, "Bolong");
        }

        return rows;
    }, [
        shortSleeve,
        longSleeve,
        sleeveless,
        customShort,
        customLong,
        customSleeveless,
        jenisLengan,
    ]);

    const jenisProduk = [
        {
            title: "T-SHIRT",
            image: "/Produk/T-Shirt/cover.jpeg",
            items: ["Kaos", "Kaos Oversize", "Polo"],
        },
        {
            title: "PDH",
            image: "/Produk/T-Shirt/cover.jpeg",
            items: ["PDH", "WorkShirt"],
        },
        {
            title: "SPORT",
            image: "/Produk/T-Shirt/cover.jpeg",
            items: ["Jersey", "Jersey Basket", "Jersey Softball"],
        },
        {
            title: "VEST",
            image: "/Produk/T-Shirt/cover.jpeg",
            items: ["Vest"],
        },
        {
            title: "JAS",
            image: "/Produk/T-Shirt/cover.jpeg",
            items: ["Almamater", "Jas Laboratorium"],
        },
        {
            title: "JACKET",
            image: "/Produk/T-Shirt/cover.jpeg",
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
            image: "/Produk/T-Shirt/cover.jpeg",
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

        if (isMerchs) {
            setPersonalData(
                Array.from({ length: qtyMerch }, (_, i) => ({
                    itemIndex: i,
                    nama: "",
                    nomor: "",
                    jabatan: "",
                    ukuran: null,
                    lengan: null,
                }))
            );
        } else {
            setPersonalData(
                generatedRows.map((row, i) => ({
                    itemIndex: i,
                    nama: "",
                    nomor: "",
                    jabatan: "",
                    ukuran: row.ukuran,
                    lengan: row.lengan,
                }))
            );
        }
    }, [generatedRows, qtyMerch, enablePersonalData, isMerchs]);

    const updatePersonalData = (
        index: number,
        field: "nama" | "nomor" | "jabatan",
        value: string
    ) => {
        setPersonalData((prev) =>
            prev.map((item, i) =>
                i === index
                    ? {
                        ...item,
                        [field]: value,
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

    const grandTotal =
        totalPendek +
        totalPanjang +
        totalBolong;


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
                if (Number(qty) > 0) {
                    result.push({
                        ukuran,
                        qty: Number(qty),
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

        // Ukuran custom
        setCustomShort([]);
        setCustomLong([]);
        setCustomSleeveless([]);

        // Merch
        setQtyMerch(0);

        // Data tambahan
        setEnablePersonalData(false);
        setShowNama(true);
        setShowNomor(true);
        setShowJabatan(true);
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

    return (
        <>
            <NavbarKonveksi />
            <main className="bg-[#fafafa]  min-h-screen pt-18 lg:px-70 flex flex-col items-center">
                <h1 className="text-[#3f3f3f] text-2xl md:text-4xl lg:text-6xl font-bold mt-5 mb-10 flex justify-center text-center">Formulir pemesanan Hanv Konveksi</h1>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setShowConfirm(true);
                    }}
                    className="w-full p-4 md:p-8 mb-15"
                >
                    {/* HEADER FORM */}
                    <div className="">
                        <div>
                            <h1 className="text-xl font-bold text-gray-700 mb-6">
                                Pilih Jenis Produk
                            </h1>

                            {/* KATEGORI */}
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                {jenisProduk.map((kategori) => (
                                    <button
                                        key={kategori.title}
                                        type="button"
                                        onClick={() =>
                                            setKategoriAktif(kategori.title)
                                        }
                                        className={`overflow-hidden  rounded-lg cursor-pointer border-2 transition 
                                            ${kategoriAktif === kategori.title
                                                ? "border-[#2B6EBC] shadow-lg"
                                                : "border-[#1a1a1a] hover:scale-105"
                                            }`}
                                    >
                                        <div className="relative h-24 md:h-28">
                                            <Image
                                                src={kategori.image}
                                                alt={kategori.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        <div
                                            className={`p-2 text-center  text-xs md:text-sm font-semibold
                                                ${kategoriAktif === kategori.title
                                                    ? "bg-[#2B6EBC] text-white"
                                                    : "bg-white text-gray-700"
                                                }`}
                                        >
                                            {kategori.title}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* PRODUK */}
                            <div className="mt-6">
                                <h2 className="font-semibold mb-3">
                                    Pilih Produk
                                </h2>

                                <div className="flex flex-wrap gap-3">
                                    {selectedKategori?.items.map((item) => (
                                        <label
                                            key={item}
                                            className="cursor-pointer"
                                        >
                                            <input
                                                type="radio"
                                                name="produk"
                                                value={item}
                                                checked={produkDipilih === item}
                                                onChange={() =>
                                                    setProdukDipilih(item)
                                                }
                                                className="hidden peer"
                                            />

                                            <div className="border rounded-lg p-2 text-center w-40 text-sm
                                            transition
                                            hover:scale-105
                                            peer-checked:bg-[#2B6EBC]
                                            peer-checked:text-white
                                            peer-checked:border-[#2B6EBC]"
                                            >
                                                {item}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid pt-5 gap-6 md:grid-cols-2">
                        <Input
                            label="Nama Pemesan"
                            value={formData.namaPemesan}
                            onChange={(v) => handleInputChange("namaPemesan", v)}
                        />
                        <Input
                            label="Nama Instansi"
                            value={formData.namaInstansi}
                            onChange={(v) => handleInputChange("namaInstansi", v)}
                        />

                        <Input
                            label="Nomor Telepon Pemesan"
                            value={formData.nomorTelepon}
                            onChange={(v) => handleInputChange("nomorTelepon", v)}
                        />
                        <Select
                            label="Sablon / Bordir"
                            options={["Sablon", "Bordir", "Tidak"]}
                            value={formData.sablonBordir}
                            onChange={(v) => handleInputChange("sablonBordir", v)}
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

                    <div className="mt-6">
                        <Input
                            label="Link Desain (Gdrive)"
                            value={formData.linkDesain}
                            onChange={(v) => handleInputChange("linkDesain", v)}
                        />
                    </div>

                    <div className="mt-6">
                        <label className="mb-2 block font-semibold">
                            Keterangan
                        </label>

                        <textarea
                            rows={5}
                            value={formData.keterangan}
                            onChange={(e) =>
                                handleInputChange("keterangan", e.target.value)
                            }
                            className="w-full rounded-xl border p-4"
                        />
                    </div>

                    {isMerchs && (
                        <div className="rounded-2xl border p-6 mt-10">

                            <h3 className="text-xl font-bold mb-4">
                                Jumlah Pesanan
                            </h3>

                            <input
                                type="number"
                                min={1}
                                value={qtyMerch}
                                onChange={(e) =>
                                    setQtyMerch(
                                        Number(e.target.value) || 0
                                    )
                                }
                                className="w-full md:w-64 rounded-xl border p-3"
                                placeholder="Masukkan jumlah"
                            />

                        </div>
                    )}



                    <div className="mt-10">

                        {!isMerchs && (
                            <>
                                <h2 className="mb-4 text-xl font-bold">
                                    Pilih Jenis Lengan
                                </h2>

                                <div className="flex flex-wrap gap-3 mb-6">

                                    {["Pendek", "Panjang", "Bolong"].map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => toggleLengan(item)}
                                            className={`px-5 py-3 rounded-xl border transition hover:scale-105 cursor-pointer
                                                ${jenisLengan.includes(item)
                                                    ? "bg-blue-600 text-white border-blue-600"
                                                    : "bg-white"
                                                }`}
                                        >
                                            Lengan {item}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}

                        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                            {!isMerchs && jenisLengan.includes("Pendek") && (
                                <SizeCard
                                    title="Lengan Pendek"
                                    sizes={shortSleeve}
                                    setSizes={setShortSleeve}
                                    custom={customShort}
                                    setCustom={setCustomShort}
                                    total={totalPendek}
                                />
                            )}

                            {!isMerchs && jenisLengan.includes("Panjang") && (
                                <SizeCard
                                    title="Lengan Panjang"
                                    sizes={longSleeve}
                                    setSizes={setLongSleeve}
                                    custom={customLong}
                                    setCustom={setCustomLong}
                                    total={totalPanjang}
                                />
                            )}

                            {!isMerchs && jenisLengan.includes("Bolong") && (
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

                        <div className="mt-4 rounded-lg bg-orange-500 px-4 py-3 text-lg font-bold text-white">
                            TOTAL SELURUH : {grandTotal}
                        </div>
                    </div>

                    {/* TAMBAHAN */}

                    <div className="mt-10">

                        <div className="flex items-center flex-wrap gap-4">

                            <h3 className="text-lg font-bold">
                                {isMerchs
                                    ? "Data Tambahan Merchandise"
                                    : "Tambahan Untuk Pakaian"}
                            </h3>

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
                                className={`px-4 py-2 rounded-lg text-white hover:scale-105 cursor-pointer ${enablePersonalData
                                    ? "bg-red-500"
                                    : "bg-green-600"
                                    }`}
                            >
                                {enablePersonalData
                                    ? "Nonaktifkan"
                                    : "Aktifkan"}
                            </button>
                        </div>

                        {enablePersonalData && (
                            <div className="flex flex-wrap gap-4 mt-4">

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={showNama}
                                        onChange={() =>
                                            setShowNama(!showNama)
                                        }
                                    />
                                    Nama
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={showNomor}
                                        onChange={() =>
                                            setShowNomor(!showNomor)
                                        }
                                    />
                                    {isMerchs ? "Nomor" : "Nomor Punggung"}
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={showJabatan}
                                        onChange={() =>
                                            setShowJabatan(!showJabatan)
                                        }
                                    />
                                    Jabatan
                                </label>

                            </div>
                        )}
                    </div>

                    {/* TABLE */}

                    {!isMerchs && enablePersonalData && (
                        <div className="mt-8 overflow-x-auto rounded-xl border">
                            <table className="min-w-full">
                                <thead className="bg-orange-500 text-white">
                                    <tr>
                                        <th className="p-3">No</th>
                                        <th className="p-3">Lengan</th>
                                        <th className="p-3">Ukuran</th>

                                        {showNama && (
                                            <th className="p-3">Nama</th>
                                        )}

                                        {showNomor && (
                                            <th className="p-3">
                                                No Punggung
                                            </th>
                                        )}

                                        {showJabatan && (
                                            <th className="p-3">
                                                Jabatan
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody>
                                    {generatedRows.map((row, i) => (
                                        <tr key={i}>

                                            <td className="border p-3 text-center">
                                                {i + 1}
                                            </td>

                                            <td className="border p-3">
                                                <input
                                                    value={row.lengan}
                                                    readOnly
                                                    className="w-full bg-gray-100"
                                                />
                                            </td>

                                            <td className="border p-3">
                                                <input
                                                    value={row.ukuran}
                                                    readOnly
                                                    className="w-full bg-gray-100"
                                                />
                                            </td>

                                            {showNama && (
                                                <td className="border p-3">
                                                    <input
                                                        value={personalData[i]?.nama ?? ""}
                                                        onChange={(e) =>
                                                            updatePersonalData(i, "nama", e.target.value)
                                                        }
                                                        className="w-full"
                                                        placeholder="Nama"
                                                    />
                                                </td>
                                            )}

                                            {showNomor && (
                                                <td className="border p-3">
                                                    <input
                                                        value={personalData[i]?.nomor ?? ""}
                                                        onChange={(e) =>
                                                            updatePersonalData(i, "nomor", e.target.value)
                                                        }
                                                        className="w-full"
                                                        placeholder="Nomor"
                                                    />
                                                </td>
                                            )}

                                            {showJabatan && (
                                                <td className="border p-3">
                                                    <input
                                                        value={personalData[i]?.jabatan ?? ""}
                                                        onChange={(e) =>
                                                            updatePersonalData(i, "jabatan", e.target.value)
                                                        }
                                                        className="w-full"
                                                        placeholder="Jabatan"
                                                    />
                                                </td>
                                            )}

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {isMerchs && enablePersonalData && (
                        <div className="mt-8 overflow-x-auto rounded-xl border">
                            <table className="min-w-full">
                                <thead className="bg-orange-500 text-white">
                                    <tr>
                                        <th className="p-3">No</th>

                                        {showNama && (
                                            <th className="p-3">Nama</th>
                                        )}

                                        {showNomor && (
                                            <th className="p-3">
                                                Nomor
                                            </th>
                                        )}

                                        {showJabatan && (
                                            <th className="p-3">
                                                Jabatan
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody>
                                    {Array.from({ length: qtyMerch }).map((_, i) => (
                                        <tr key={i}>
                                            <td className="border p-3 text-center">
                                                {i + 1}
                                            </td>

                                            {showNama && (
                                                <td className="border p-3">
                                                    <input
                                                        value={personalData[i]?.nama ?? ""}
                                                        onChange={(e) =>
                                                            updatePersonalData(i, "nama", e.target.value)
                                                        }
                                                        className="w-full"
                                                    />
                                                </td>
                                            )}

                                            {showNomor && (
                                                <td className="border p-3">
                                                    <input
                                                        value={personalData[i]?.nomor ?? ""}
                                                        onChange={(e) =>
                                                            updatePersonalData(i, "nomor", e.target.value)
                                                        }
                                                        className="w-full"
                                                    />
                                                </td>
                                            )}

                                            {showJabatan && (
                                                <td className="border p-3">
                                                    <input
                                                        value={personalData[i]?.jabatan ?? ""}
                                                        onChange={(e) =>
                                                            updatePersonalData(i, "jabatan", e.target.value)
                                                        }
                                                        className="w-full"
                                                    />
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="mx-auto mt-10 block hover:scale-105 cursor-pointer rounded-xl bg-blue-600 px-10 py-4 font-bold text-white"
                    >
                        KIRIM FORM PEMESANAN
                    </button>
                </form>
                {showConfirm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                        <div className="w-[90%] max-w-md rounded-2xl bg-white p-6 shadow-xl">

                            <h2 className="text-2xl font-bold text-gray-800">
                                Konfirmasi
                            </h2>

                            <p className="mt-3 text-gray-600">
                                Apakah Anda yakin ingin mengirim formulir pemesanan ini?
                            </p>

                            <div className="mt-6 flex justify-end gap-3">

                                <button
                                    type="button"
                                    onClick={() => setShowConfirm(false)}
                                    className="rounded-lg border px-5 py-2 hover:bg-gray-100"
                                    disabled={isSubmitting}
                                >
                                    Batal
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isSubmitting ? "Mengirim..." : "Ya, Kirim"}
                                </button>

                            </div>
                        </div>
                    </div>
                )}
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
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
}) {
    return (
        <div>
            <label className="mb-2 block font-semibold">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border p-3"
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
            <label className="mb-2 block font-semibold">
                {label}
            </label>

            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border p-3"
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
        <div className="rounded-2xl border p-5">
            <h3 className="mb-4 text-center text-lg font-bold">
                {title}
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {Object.keys(sizes).map((size) => (
                    <div
                        key={size}
                        className="flex items-center gap-2"
                    >
                        <span className="w-12 font-semibold">
                            {size}
                        </span>

                        <input
                            type="number"
                            min={0}
                            value={sizes[size] || ""}
                            onChange={(e) =>
                                setSizes({
                                    ...sizes,
                                    [size]:
                                        e.target.value === ""
                                            ? ""
                                            : Number(e.target.value),
                                })
                            }
                            className="w-full rounded border p-2"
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
                className="mt-4 rounded hover:scale-105 cursor-pointer bg-gray-700 px-4 py-2 text-white"
            >
                + Custom
            </button>

            {custom.map((item: any, idx: number) => (
                <div
                    key={idx}
                    className="mt-2 items-center flex gap-2"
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
                        className="flex-1 rounded border p-2"
                    />

                    <input
                        type="number"
                        placeholder="Qty"
                        value={item.qty}
                        onChange={(e) => {
                            const updated = [...custom];
                            updated[idx].qty =
                                Number(e.target.value) || 0;
                            setCustom(updated);
                        }}
                        className="w-24 rounded border p-2"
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
                        className="flex items-center cursor-pointer justify-center h-8 w-8 rounded-full bg-red-500 text-white font-bold transition-all hover:bg-red-600 hover:scale-105"
                        title="Hapus ukuran"
                    >
                        ✕
                    </button>
                </div>
            ))}

            <div className="mt-5 rounded bg-orange-500 p-3 text-center font-bold text-white">
                TOTAL : {total}
            </div>
        </div>
    );
}