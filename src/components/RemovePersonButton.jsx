import { useState } from "react";
import { Button, Modal, View } from "reshaped";
import { IconTrash } from "@tabler/icons-react";

export default function RemovePersonButton({ number, onRemove }) {
    const [active, setActive] = useState(false);
    const cancel = () => setActive(false);

    return (
        <>
            <Button variant="ghost" color="critical" icon={<IconTrash size={16} />}
                onClick={() => setActive(true)}>
                Fjern person
            </Button>
            <Modal active={active} onClose={cancel} size="420px">
                <View gap={5}>
                    <View gap={2}>
                        <Modal.Title>Fjern person {number}?</Modal.Title>
                        <Modal.Subtitle>
                            Billedet og oplysningerne fjernes fra listen. Det kan ikke fortrydes.
                        </Modal.Subtitle>
                    </View>
                    <View direction="row" justify="end" gap={3}>
                        <Button variant="outline" color="neutral" onClick={cancel}
                            attributes={{ style: { backgroundColor: "white", color: "#222" } }}>
                            Annuller
                        </Button>
                        <Button variant="solid" color="critical" onClick={onRemove}>
                            Fjern
                        </Button>
                    </View>
                </View>
            </Modal>
        </>
    );
}
