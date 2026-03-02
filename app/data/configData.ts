import { Model } from "../types/config";

/**
 * ALMAHYRA MODEL CONFIGURATOR DATA
 * 
 * Cara mengganti foto:
 * 1. Taruh foto kamu di folder public/models/
 * 2. Ganti path di bawah ini sesuai nama file foto kamu
 *    Contoh: "/models/nama-foto-kamu.png" 
 * 
 * Cara menambah model baru:
 * - Copy salah satu object di array models
 * - Ganti id, name, description, dan variants-nya
 * 
 * Cara menambah varian warna/interior:
 * - Tambah object baru di dalam array variants
 */

export const models: Model[] = [
    {
        id: "model-1",
        name: "Modern Residence",
        description: "Desain modern minimalis dengan sentuhan kontemporer",
        // Varian warna eksterior
        variants: [
            {
                id: "white",
                label: "Putih",
                color: "#f5f0e8",
                image: "/models/model-exterior-white.png",
            },
            {
                id: "brown",
                label: "Coklat",
                color: "#8B6914",
                image: "/models/model-exterior-brown.png",
            },
            {
                id: "dark",
                label: "Gelap",
                color: "#2a2a2a",
                image: "/models/model-exterior-dark.png",
            },
        ],
    },
    {
        id: "model-2",
        name: "Interior Collection",
        description: "Koleksi desain interior untuk berbagai tipe ruangan",
        // Varian tipe ruangan interior
        variants: [
            {
                id: "living",
                label: "Living Room",
                color: "#c9a96e",
                image: "/models/interior-living.png",
            },
            {
                id: "bedroom",
                label: "Bedroom",
                color: "#7a6b5d",
                image: "/models/interior-bedroom.png",
            },
            {
                id: "kitchen",
                label: "Kitchen",
                color: "#e8dcc8",
                image: "/models/interior-kitchen.png",
            },
        ],
    },
];
