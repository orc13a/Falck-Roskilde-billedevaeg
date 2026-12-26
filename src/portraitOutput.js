import { zipSync } from "fflate";

export async function downloadPortraits(portraits) {
    const files = {};
    const used = new Set();
    for (const canvas of portraits) {
        const { name, prefix } = canvas.dataset;
        const cleanName = name.normalize().replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "_");
        const base = `${prefix || "Uden_nummer"}-${cleanName || "Person"}`;
        let filename = `${base}.jpg`;
        let count = 2;
        while (used.has(filename.toLowerCase())) {
            filename = `${base}_${count++}.jpg`;
        }
        used.add(filename.toLowerCase());

        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.98));
        if (!blob) throw new Error("JPG kunne ikke dannes");
        files[filename] = new Uint8Array(await blob.arrayBuffer());
    }

    // JPG er allerede komprimeret, så gem filerne direkte i arkivet.
    const archive = new Blob([zipSync(files, { level: 0 })], { type: "application/zip" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(archive);
    link.download = "Pixum.zip";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
