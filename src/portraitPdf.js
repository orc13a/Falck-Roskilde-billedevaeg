// PDF bruger punkter. Fastlæg printmålene uafhængigt af skærmens opløsning.
const mm = value => value * 72 / 25.4;

// Alle mål er i millimeter på liggende A4.
const layouts = {
    student: { columns: 3, rows: 2, w: 70, h: 90, gap: 4, filename: "Elevtavle.pdf" },
    staff: { columns: 2, rows: 1, w: 130, h: 180, gap: 7, filename: "Personalevæg.pdf" },
};

export async function createPortraitPdf(portraits, type) {
    const { PDFDocument, rgb } = await import("pdf-lib");
    const pdf = await PDFDocument.create();
    const { columns, rows, w, h, gap } = layouts[type];
    const left = (297 - columns * w - (columns - 1) * gap) / 2;
    const top = (210 - rows * h - (rows - 1) * gap) / 2;
    const width = mm(w);
    const height = mm(h);
    const line = mm(0.3);
    let page;
    for (const [index, canvas] of portraits.entries()) {
        const slot = index % (columns * rows);
        if (slot === 0) page = pdf.addPage([mm(297), mm(210)]);

        // PDF har nulpunkt nederst til venstre. Læs fra øverst til venstre.
        const x = mm(left + (slot % columns) * (w + gap));
        const y = mm(210 - top - h - Math.floor(slot / columns) * (h + gap));
        const image = await pdf.embedJpg(canvas.toDataURL("image/jpeg", 0.98));
        page.drawRectangle({
            x: x - line / 2, y: y - line / 2,
            width: width + line, height: height + line,
            borderWidth: line, borderColor: rgb(0, 0, 0),
        });
        page.drawImage(image, { x, y, width, height });
    }
    return pdf.save();
}

export async function downloadPortraitPdf(portraits, type) {
    const bytes = await createPortraitPdf(portraits, type);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    link.download = layouts[type].filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
