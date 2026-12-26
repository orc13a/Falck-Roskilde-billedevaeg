import { useRef, useState } from "react";
import { downloadPortraitPdf } from "../portraitPdf";
import { Alert, Button, Card, Container, Text, View } from "reshaped";
import RemovePersonButton from "../components/RemovePersonButton";
import PersonActions from "../components/PersonActions";
import Header from "../components/Header";

import '../css/Et.css';
import EtImageGenerator from "../components/EtImageGenerator";
import { IconPlus, IconPrinter } from "@tabler/icons-react";

function Et() {
    // Et fast id bevarer de andre personers billeder og felter, når et kort fjernes.
    const [people, setPeople] = useState([1]);
    const nextId = useRef(2);
    const cards = useRef(null);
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
        setBusy(true);
        setMessage("");
        try {
            await downloadPortraitPdf(portraits, "student");
        } catch {
            setMessage("Billederne kunne ikke fremkaldes. Prøv igen.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <Header isActive="elevtarvle" />
            <main>
                <Container>
                    <Card raised>
                        <View>
                            <Container>
                                <Text variant="featured-6" weight="medium">
                                    Billeder til elevtavlen.<br />
                                    Disse billeder skal kun printes på stationen.
                                </Text>
                            </Container>
                            <Container>
                                <div style={{ marginTop: '20px' }}>
                                    <div className="et-header-container">
                                        <div className="et-header-button-container">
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
                                                    icon={<IconPrinter size={16} />}
                                                >
                                                    Hent PDF til print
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
                        <Alert color="primary" icon={IconPrinter}>
                            <Text variant="featured-6" weight="medium">
                                Print på liggende A4 ved 100 % skalering. Hver side har plads til seks billeder på 7 × 9 cm.<br/>
                                Klip langs indersiden af den sorte kant.
                            </Text>
                        </Alert>
                        {message && <p role="alert">{message}</p>}
                        <div ref={cards} className="et-people" onChange={() => setMessage("")} style={{ marginTop: "25px" }}>
                            {people.map((id, index) => (
                                <section key={id} id={`person-${id}`}>
                                    <View direction="row" align="center" justify="space-between" padding={4}>
                                        <Text variant="featured-3">Person {index + 1}</Text>
                                        {people.length > 1 && (
                                            <RemovePersonButton number={index + 1} onRemove={() => {
                                                setPeople(current => current.filter(person => person !== id));
                                                setMessage("");
                                            }} />
                                        )}
                                    </View>
                                    <EtImageGenerator showErrors={checkedPeople.includes(id)} />
                                </section>
                            ))}
                        </div>
                    </Container>
                </div>
                <PersonActions onAdd={addPerson} />
            </main>
        </>
    );
}

export default Et;
