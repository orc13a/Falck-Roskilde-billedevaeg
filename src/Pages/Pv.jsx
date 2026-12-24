import { Button, Container, Tabs, Text, View } from "reshaped";
import Header from "../components/Header";

import '../css/Pv.css';
import PvImageGenerator from "../components/PvImageGenerator";

function Pv() {
    return (
        <>
            <Header isActive="personale-væg" />
            <main>
                <Container>
                    <View>
                        <Text variant="body-1">
                            Fremkald billeder til personale væg.<br />
                            Vælg om du vil fremkalde billeder til Pixum eller til print.
                        </Text>
                        <Container>
                            <div style={{ marginTop: '20px' }}>
                                <div className="pv-header-container">
                                    <div>
                                        <Tabs
                                            size="large"
                                            variant="pills-raised"
                                            defaultValue="1"
                                        >
                                            <Tabs.List>
                                                <Tabs.Item value="1">Pixum billeder</Tabs.Item>
                                                <Tabs.Item value="2">Print billeder</Tabs.Item>
                                            </Tabs.List>
                                        </Tabs>
                                    </div>
                                    <div>
                                        <Button
                                            variant="solid"
                                            size="large"
                                            color="primary"
                                        >
                                            Fremkald billeder
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </View>
                </Container>
                <div style={{ marginTop: '50px' }}>
                    <Container>
                        <PvImageGenerator />
                    </Container>
                </div>
            </main>
        </>
    );
}

export default Pv;