import { IconFileUpload } from "@tabler/icons-react";
import { useId, useState } from "react";
import { Card, Container, FileUpload, Switch, FormControl, TextField, Tooltip, View } from "reshaped";
import PvCanvas from "./PvCanvas";

// Hvert navn må indeholde bogstaver, bindestreger og apostroffer.
const namePart = /\p{L}[\p{L}\p{M}]*(?:[-‐‑'’]\p{L}[\p{L}\p{M}]*)*/u;
const fullName = new RegExp(`^${namePart.source} ${namePart.source}$`, "u");

function PersonField({ label, error, showErrors, inputAttributes, ...props }) {
    const [touched, setTouched] = useState(false);
    const errorId = useId();
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const showError = Boolean(error && (touched || showErrors));

    return (
        <FormControl required hasError={showError}>
            <FormControl.Label>{label}</FormControl.Label>
            <Tooltip position="top" text={<span>{error}</span>}
                active={showError && (focused || hovered) && !dismissed}>
                {attributes => (
                    <div {...attributes}>
                        <TextField {...props} size="large" inputAttributes={{
                            ...inputAttributes,
                            required: true,
                            "data-person-invalid": error ? "true" : undefined,
                            "aria-errormessage": showError ? errorId : undefined,
                            onFocus: () => {
                                setFocused(true);
                                setDismissed(false);
                            },
                            onBlur: () => {
                                setTouched(true);
                                setFocused(false);
                            },
                            onMouseEnter: () => {
                                setHovered(true);
                                setDismissed(false);
                            },
                            onMouseLeave: () => setHovered(false),
                            onKeyDown: event => {
                                if (event.key === "Escape") setDismissed(true);
                            },
                        }} />
                        <span id={errorId} hidden>{showError && error}</span>
                    </div>
                )}
            </Tooltip>
        </FormControl>
    );
}

function PvImageGenerator({ showErrors }) {
    const [controls, setControls] = useState(null);
    const [failed, setFailed] = useState(false);
    const [file, setFile] = useState(null);
    const [newStudent, setNewStudent] = useState(false);
    const [startDate, setStartDate] = useState("");
    const [name, setName] = useState("");
    const [serviceNumber, setServiceNumber] = useState("");

    return (
        <div style={{ paddingBottom: '50px', height: '100%' }}>
            <Container className="pv-image-generator-main-container">
                <Card className="pv-image-generator-card">
                    <div className="pv-image-generator-grid">
                        <View className="pv-image-generator-grid-item">
                            <PvCanvas
                                controls={controls}
                                file={failed ? null : file}
                                onError={setFailed}
                                name={name}
                                filePrefix={newStudent ? "Elev" : serviceNumber}
                                detail={newStudent
                                    ? startDate.split("-").reverse().join("/") || "Startdato"
                                    : serviceNumber || "Mandskabsnummer"}
                            />
                        </View>
                        <View className="pv-image-generator-grid-item">
                            <View borderRadius="medium" direction="column">
                                <Container className="pv-image-generator-container" width="100%">
                                    <View>
                                        <FileUpload
                                            size="large"
                                            height="150px"
                                            name="image"
                                            inputAttributes={{ accept: "image/*" }}
                                            onChange={({ value }) => {
                                                setFailed(false);
                                                setFile(value[0] ?? null);
                                            }}
                                        >
                                            <View gap={2} justify="center" align="center" height="100%">
                                                {/* <Icon svg={MicIcon} size={6} /> */}
                                                <IconFileUpload size={32} />
                                                <b>
                                                    {file ? "Skift billede" : "Upload billede her"}
                                                </b>
                                            </View>
                                        </FileUpload>
                                        {failed && <span role="alert">Billedet kunne ikke læses. Vælg et andet billede.</span>}
                                    </View>
                                    <View>
                                        <Switch name="newStudent" size="large" reversed
                                            checked={newStudent}
                                            onChange={({ checked }) => setNewStudent(checked)}
                                        >
                                            <b className="pv-image-generator-switch-text">
                                                Ny kommende elev?
                                            </b>
                                        </Switch>
                                    </View>
                                    <View className="pv-image-generator-form">
                                        <PersonField
                                            label="Navn"
                                            name="name"
                                            value={name}
                                            onChange={({ value }) => setName(value)}
                                            placeholder="Fornavn og sidste efternavn"
                                            showErrors={showErrors}
                                            error={!fullName.test(name) && "Skriv kun fornavn og sidste efternavn med ét mellemrum."}
                                        />
                                        {newStudent ? (
                                            <PersonField
                                                key="date"
                                                label="Startdato"
                                                name="date"
                                                value={startDate}
                                                onChange={({ value }) => setStartDate(value)}
                                                inputAttributes={{ type: "date" }}
                                                showErrors={showErrors}
                                                error={!startDate && "Vælg en startdato."}
                                            />
                                        ) : (
                                            <PersonField
                                                key="number"
                                                label="Mandskabsnummer"
                                                name="mandskabsnummer"
                                                placeholder="0112"
                                                value={serviceNumber}
                                                onChange={({ value }) => setServiceNumber(value.replace(/\D/g, "").slice(0, 4))}
                                                inputAttributes={{ inputMode: "numeric" }}
                                                showErrors={showErrors}
                                                error={!serviceNumber && "Indtast et mandskabsnummer."}
                                            />
                                        )}
                                    </View>
                                    <div ref={setControls} />
                                </Container>
                            </View>
                        </View>
                    </div>
                </Card>
            </Container>
        </div>
    );
}

export default PvImageGenerator;
