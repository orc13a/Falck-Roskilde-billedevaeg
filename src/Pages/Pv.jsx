import { useRef, useState } from "react";
import { downloadPortraits, printPortraits } from "../portraitOutput";
import { Alert, Button, Card, Container, Link, Tabs, Text, View } from "reshaped";
import Header from "../components/Header";

import '../css/Pv.css';
import PvImageGenerator from "../components/PvImageGenerator";
import { IconAlertTriangle, IconPlus, IconPrinter, IconDownload, IconTrash } from "@tabler/icons-react";

function Pv() {
    // Et fast id bevarer de andre personers billeder og felter, når et kort fjernes.
    const [people, setPeople] = useState([1]);
    const nextId = useRef(2);
    const cards = useRef(null);
    const [mode, setMode] = useState("pixum");
    const [message, setMessage] = useState("");
    const [checkedPeople, setCheckedPeople] = useState([]);
    const [busy, setBusy] = useState(false);

    function addPerson() {
        const id = nextId.current++;
        setPeople(current => [...current, id]);
        setMessage("");
        requestAnimationFrame(() => document.getElementById(`person-${id}`)?.scrollIntoView());
    }

    async function exportPeople() {
        const invalid = cards.current.querySelector('input[data-person-invalid="true"]');
        if (invalid) {
            setCheckedPeople(people);
            setMessage("");
            invalid.focus();
            invalid.scrollIntoView({ block: "center" });
            return;
        }

        const portraits = Array.from(cards.current.querySelectorAll("canvas"));
        if (mode === "pixum") {
            const pending = portraits.findIndex(canvas => canvas.dataset.ready !== "true");
            if (pending !== -1) {
                setMessage(
                    <div style={{ marginTop: "25px" }}>
                        <Alert color="critical" icon={IconAlertTriangle} attributes={{ role: "alert" }}
                            title={<Text variant="featured-6" weight='bold'>Person {`${pending + 1}`} mangler et billede</Text>}>
                            <Text variant="featured-6" weight="medium">
                                Upload et foto eller fjern personen, før du henter billeder til Pixum.
                            </Text>
                        </Alert>
                    </div>
                );
                return;
            }
        }
        setBusy(true);
        setMessage("");
        try {
            if (mode === "print") {
                printPortraits(portraits);
            } else {
                await downloadPortraits(portraits);
            }
        } catch {
            setMessage("Billederne kunne ikke fremkaldes. Prøv igen.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <Header isActive="personale-væg" />
            <main>
                <Container>
                    <Card raised>
                        <View>
                            <Container>
                                <Text variant="featured-6" weight="medium">
                                    Fremkald billeder til personale væg.<br />
                                    Vælg om du vil fremkalde billeder til Pixum eller til print.
                                </Text>
                            </Container>
                            <Container>
                                <div style={{ marginTop: '20px' }}>
                                    <div className="pv-header-container">
                                        <div>
                                            <Tabs
                                                size="large"
                                                variant="pills-raised"
                                                value={mode}
                                                onChange={({ value }) => {
                                                    setMode(value);
                                                    setMessage("");
                                                }}
                                            >
                                                <Tabs.List>
                                                    <Tabs.Item value="pixum">Pixum billeder</Tabs.Item>
                                                    <Tabs.Item value="print">Print billeder</Tabs.Item>
                                                </Tabs.List>
                                            </Tabs>
                                        </div>
                                        <div className="pv-header-button-container">
                                            <div>
                                                <Button
                                                    variant="outline"
                                                    size="large"
                                                    color="primary"
                                                    onClick={addPerson}
                                                    icon={<IconPlus size={16} />}
                                                >
                                                    Tilføj person
                                                </Button>
                                            </div>
                                            <div>
                                                <Button
                                                    variant="solid"
                                                    size="large"
                                                    color="primary"
                                                    onClick={exportPeople}
                                                    disabled={busy}
                                                    icon={mode === "print" ? <IconPrinter size={16} /> : <IconDownload size={16} />}
                                                >
                                                    Fremkald billeder
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Container>
                        </View>
                    </Card>
                </Container>
                <div style={{ marginTop: '50px' }}>
                    <Container>
                        {mode === "pixum" && (
                            <Alert color="primary" icon={IconDownload}>
                                <Text variant="featured-6" weight="medium" className="pixum-info-text">
                                    Gå ind på <Link href="https://www.pixum.dk/photo-prints/configurator">Pixum.dk</Link>, opload billederne efter du har fremkaldt dem her.<br/>
                                    Vælg følgende indstillinger i toppen af siden på Pixum:
                                    <br/>
                                    <br/>
                                    <li><b>FORMAT:</b> Klassisk format</li>
                                    <li><b>STØRRELSE:</b> 13x18 cm</li>
                                    <li><b>PAPIRVARIANT:</b> Glans</li>
                                    <li><b>ANTAL:</b> 1</li>
                                    <li><b>KANT:</b> Uden kant</li>
                                </Text>
                            </Alert>
                        )}
                        {mode === "print" && (
                            <Alert color="primary" icon={IconPrinter}>
                                <Text variant="featured-6" weight="medium">
                                    Vælg liggende A4 og 100 % skalering. Hvert billede måler 13 × 18 cm.
                                </Text>
                            </Alert>
                        )}
                        {typeof message === "string" && message ? <p role="status">{message}</p> : message}
                        <div ref={cards} className="pv-people" onChange={() => setMessage("")} style={{ marginTop: "25px" }}>
                            {people.map((id, index) => (
                                <section key={id} id={`person-${id}`}>
                                    <View direction="row" align="center" justify="space-between" padding={4}>
                                        <Text variant="featured-3">Person {index + 1}</Text>
                                        {people.length > 1 && (
                                            <Button variant="ghost" color="critical" icon={<IconTrash size={16} />} onClick={() => {
                                                if (window.confirm(`Fjern person ${index + 1} og billedet?`)) {
                                                    setPeople(current => current.filter(person => person !== id));
                                                    setMessage("");
                                                }
                                            }}>
                                                Fjern person
                                            </Button>
                                        )}
                                    </View>
                                    <PvImageGenerator showErrors={checkedPeople.includes(id)} />
                                </section>
                            ))}
                        </div>
                    </Container>
                </div>
            </main>
        </>
    );
}

export default Pv;
