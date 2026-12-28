import { Button, FormControl, Slider, Text, View } from "reshaped";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import placeholder from "../assets/noPicture.png";

// Mål ved ca. 300 PPI. Elevtavlen har kun én linje i navnefeltet.
const staff = { width: 1535, height: 2126, photoHeight: 1726, label: "Personalebillede, 13 × 18 cm" };
// Navnefeltet er øget fra 140 til 199 px (+5 mm ved 300 PPI).
const student = { width: 827, height: 1063, photoHeight: 864, label: "Elevbillede, 7 × 9 cm" };
const initialCrop = { zoom: 1, x: 0, y: 0 };

function fitCrop({ width, photoHeight }, image, { zoom, x, y }) {
    // Ved 100 % zoom skal billedet dække både bredden og højden uden at ændre proportioner.
    const scale = Math.max(width / image.width, photoHeight / image.height) * zoom;
    // x og y måles fra midten. Halvdelen af overskuddet på hver akse kan bruges til at flytte billedet.
    const limit = (offset, extra) => Math.max(-extra / 2, Math.min(extra / 2, offset));
    return {
        zoom,
        x: limit(x, image.width * scale - width),
        y: limit(y, image.height * scale - photoHeight),
        scale,
    };
}

function adjustTemperature(ctx, temperature, { width, photoHeight }) {
    if (!temperature) return;
    // Læs kun fotofeltet, så farvejusteringen aldrig påvirker navnefeltet.
    const pixels = ctx.getImageData(0, 0, width, photoHeight);
    const { data } = pixels;
    // Løft de svagere farvekanaler, så lyse områder kan blive hvide.
    const strength = Math.abs(temperature) / 100;
    // Hver pixel har fire værdier i rækkefølgen rød, grøn, blå og alfa. Vælg blå ved negative værdier og rød ved positive.
    const channel = temperature < 0 ? 2 : 0;
    const gain = 1 + strength * 0.6;
    const green = 1 + strength * 0.2;
    for (let i = 0; i < data.length; i += 4) {
        data[i + channel] *= gain;
        data[i + 1] *= green;
    }
    ctx.putImageData(pixels, 0, 0);
}

let printPlaceholder;

function getPrintPlaceholder(photo) {
    if (printPlaceholder) return printPlaceholder;
    const surface = document.createElement("canvas");
    surface.width = photo.width;
    surface.height = photo.height;
    const ctx = surface.getContext("2d");
    ctx.drawImage(photo, 0, 0);
    const pixels = ctx.getImageData(0, 0, surface.width, surface.height);
    const { data } = pixels;
    // Originalens streger er grå (#e1e1e1). Bevar de bløde kanter mod hvid.
    for (let i = 0; i < data.length; i += 4) {
        const gray = Math.max(0, (data[i] - 225) * 255 / 30);
        data[i] = data[i + 1] = data[i + 2] = gray;
    }
    ctx.putImageData(pixels, 0, 0);
    printPlaceholder = surface;
    return surface;
}

function drawPortrait(canvas, image, name, detail, crop, temperature, format) {
    const { width, height, photoHeight } = format;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);

    if (image) {
        const { scale, x, y } = fitCrop(format, image, crop);
        const w = image.width * scale;
        const h = image.height * scale;
        ctx.save();
        if (image === printPlaceholder) ctx.globalAlpha = 0.45;
        ctx.drawImage(image, (width - w) / 2 + x, (photoHeight - h) / 2 + y, w, h);
        ctx.restore();
        adjustTemperature(ctx, temperature, format);
    }

    // Tegn navnefeltet oven på den del af portrættet, der eventuelt rager ned under fotofeltet.
    ctx.fillStyle = "#66172A";
    ctx.fillRect(0, photoHeight, width, height - photoHeight);
    ctx.fillStyle = "#fff";
    if (format === student) {
        ctx.font = "700 64px Poppins, sans-serif";
        const { actualBoundingBoxAscent, actualBoundingBoxDescent } = ctx.measureText(name);
        const centerY = (photoHeight + height) / 2;
        const baseline = centerY + (actualBoundingBoxAscent - actualBoundingBoxDescent) / 2;
        ctx.fillText(name, 40, baseline, width - 80);
        return;
    }
    // Hold 100 px fri i hver side, og gør skriften mindre, hvis navnet er for langt.
    const maxWidth = width - 200;
    ctx.font = "700 120px Poppins, sans-serif";
    const size = Math.min(120, 120 * maxWidth / ctx.measureText(name).width);
    ctx.font = `700 ${size}px Poppins, sans-serif`;
    ctx.fillText(name, 100, photoHeight + 170, maxWidth);
    ctx.font = "400 100px Poppins, sans-serif";
    ctx.fillText(detail, 100, photoHeight + 320, maxWidth);
}

export default function PvCanvas({ isStudent = false, controls, file, name, filePrefix, detail, onError }) {
    const format = isStudent ? student : staff;
    const { width, height, photoHeight } = format;
    const canvas = useRef(null);
    const drag = useRef(null);
    const [crop, setCrop] = useState(initialCrop);
    const [fontsReady, setFontsReady] = useState(false);
    const [loaded, setLoaded] = useState(null);
    const [temperature, setTemperature] = useState(0);
    // Ved filskift må det tidligere portræt ikke vises, mens den nye fil indlæses.
    const image = loaded?.file === file ? loaded?.photo : null;
    // Silhuetten kan vises uden en fil. Billedværktøjerne kræver et indlæst brugerfoto.
    const editable = Boolean(file && image);

    function resetPhoto() {
        setCrop(initialCrop);
        setTemperature(0);
    }

    // Indlæs den valgte fil lokalt i browseren, eller brug silhuetten, når ingen fil er valgt.
    useEffect(() => {
        const url = file ? URL.createObjectURL(file) : placeholder;
        const photo = new Image();
        photo.onload = () => {
            drag.current = null;
            resetPhoto();
            setLoaded({ file, photo: file ? photo : getPrintPlaceholder(photo) });
        };
        photo.onerror = () => {
            setLoaded(null);
            onError(true);
        };
        photo.src = url;
        return () => {
            photo.onload = photo.onerror = null;
            // Frigiv den midlertidige billedadresse ved filskift, eller når komponenten fjernes.
            if (file) URL.revokeObjectURL(url);
        };
    }, [file, onError]);

    // Tegn igen, når begge Poppins-skriftsnit er klar. Canvas opdaterer ikke selv allerede tegnet tekst.
    useEffect(() => {
        let active = true;
        Promise.all([document.fonts.load("700 120px Poppins"), document.fonts.load("400 100px Poppins")])
            .then(() => { if (active) setFontsReady(true); }, () => {});
        return () => { active = false; };
    }, []);

    // Tegn hele portrættet igen, når billedet, teksten eller indstillingerne ændres.
    useEffect(() => {
        drawPortrait(canvas.current, image, name.trim() || "Navn", detail, crop, temperature, format);
    }, [image, name, detail, crop, temperature, fontsReady, format]);

    function startDrag(event) {
        if (!event.isPrimary || event.button !== 0) return;
        // Fortsæt med at modtage bevægelser, selv hvis markøren forlader fotofeltet under et træk.
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }

    function movePhoto(event) {
        const last = drag.current;
        if (last?.id !== event.pointerId) return;
        // Omregn bevægelsen fra skærmens pixels til canvas-pixels, så billedet følger fingeren eller musen.
        const rect = event.currentTarget.getBoundingClientRect();
        const dx = (event.clientX - last.x) * width / rect.width;
        const dy = (event.clientY - last.y) * photoHeight / rect.height;
        last.x = event.clientX;
        last.y = event.clientY;
        setCrop(prev => fitCrop(format, image, { zoom: prev.zoom, x: prev.x + dx, y: prev.y + dy }));
    }

    function changeZoom({ value }) {
        const zoom = value / 100;
        // Bevar motivet i midten, medmindre billedkanten sætter grænsen.
        const ratio = zoom / crop.zoom;
        setCrop(fitCrop(format, image, { zoom, x: crop.x * ratio, y: crop.y * ratio }));
    }


    return (
        <>
            <div className={isStudent ? "et-image-preview" : "pv-image-preview"}>
                <canvas ref={canvas} data-ready={editable} data-name={name.trim()} data-prefix={filePrefix} width={width} height={height} aria-label={format.label} />
                {editable && (
                    <div className={isStudent ? "et-photo-drag" : "pv-photo-drag"} style={{ height: photoHeight / height * 100 + "%" }}
                        onPointerDown={startDrag} onPointerMove={movePhoto}
                        onLostPointerCapture={() => { drag.current = null; }} />
                )}
            </div>
            {/* Placér skyderne under formularen i PvImageGenerator, mens PvCanvas styrer værdierne. */}
            {controls && createPortal(
                <View gap={4}>
                    <FormControl>
                        <FormControl.Label>Zoom · {Math.round(crop.zoom * 100)} %</FormControl.Label>
                        <Slider name="zoom" min={100} max={400} disabled={!editable}
                            value={Math.round(crop.zoom * 100)} onChange={changeZoom}
                            renderValue={({ value }) => `${value} %`} />
                    </FormControl>
                    <FormControl>
                        <FormControl.Label>Temperatur · {temperature > 0 ? "+" : ""}{temperature}</FormControl.Label>
                        <Slider name="temperature" min={-100} max={100} disabled={!editable}
                            value={temperature} onChange={({ value }) => setTemperature(value)} />
                    </FormControl>
                    <View direction="row" align="center" justify="space-between" gap={3}>
                        <Text variant="body-2" color="neutral-faded">
                            {editable ? "Træk i billedet for at flytte det. Skub temperaturen mod venstre for køligere farver." : "Upload et billede for at justere det."}
                        </Text>
                        <Button variant="outline" disabled={!editable} onClick={resetPhoto}>Nulstil</Button>
                    </View>
                </View>,
                controls
            )}
        </>
    );
}
