import { useState } from "react";
import { Calendar, Card, Container, FileUpload, Grid, Switch, Text, TextField, View } from "reshaped";

function PvImageGenerator() {
    const [mandskabsnummer, setMandskabsnummer] = useState("");

    return (
        <div style={{ paddingBottom: '50px', height: '100%' }}>
            <Container className="pv-image-generator-main-container">
                <Card className="pv-image-generator-card">
                    <div className="pv-image-generator-grid">
                        <View className="pv-image-generator-grid-item">
                            <View backgroundColor="neutral" borderRadius="medium">
                                
                            </View>
                        </View>
                        <View className="pv-image-generator-grid-item">
                            <View borderRadius="medium" direction="column">
                                <Container className="pv-image-generator-container" width="100%">
                                    <View>
                                        <FileUpload
                                            size="large"
                                            height="250px"
                                            name="image"
                                            
                                        >
                                            <b>
                                                Opload billede her.
                                            </b>
                                        </FileUpload>
                                    </View>
                                    <View>
                                        <Switch name="newStudent" size="large" reversed>
                                            <b className="pv-image-generator-switch-text">
                                                Ny elev?
                                            </b>
                                        </Switch>
                                    </View>
                                    <View className="pv-image-generator-form">
                                        <View>
                                            <Text variant="body-1">
                                                <b>Navn</b>
                                            </Text>
                                            <TextField
                                                name="name"
                                                placeholder="Fornavn + BAGERSTE efternavn"
                                                size="large"
                                                inputAttributes={{ minLength: 2 }}
                                            />
                                        </View>
                                        <View>
                                            <Text variant="body-1">
                                                <b>Mandskabsnummer</b>
                                            </Text>
                                            <TextField
                                                name="mandskabsnummer"
                                                placeholder="0112"
                                                size="large"
                                                value={mandskabsnummer}
                                                onChange={({ value }) => {
                                                    setMandskabsnummer(value.replace(/\D/g, "").slice(0, 4));
                                                }}
                                                inputAttributes={{
                                                    inputMode: "numeric"
                                                }}
                                            />
                                        </View>
                                        {/* <View>
                                            <Text variant="body-1">
                                                <b>Start dato</b>
                                            </Text>
                                            <TextField
                                                name="date"
                                                placeholder="mm/dd/yyyy"
                                                size="large"
                                                inputAttributes={{ minLength: 2 }}
                                            />
                                        </View> */}
                                    </View>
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
