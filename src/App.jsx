import { useNavigate } from 'react-router-dom';
import { Button, Card, Container, Text, View } from 'reshaped'
import './css/App.css'
import Header from './components/Header'

function App() {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <main>
                <Container className="main-container">
                    <View>
                        <Card className="card">
                            <div>
                                <Text variant="featured-4">
                                    Personale væg
                                </Text>
                                <div style={{ marginTop: '10px' }}>
                                    <Text variant="body-1">
                                        Her fremkalder du billeder til personale væggen. De kan entens printes til f.eks. der kommmer nye elever, eller til bestilling via Pixum.
                                    </Text>
                                </div>
                            </div>
                            <Button
                                variant="solid"
                                color="primary"
                                fullWidth
                                onClick={() => navigate('/pv')}
                            >
                                Fremkald billeder
                            </Button>
                        </Card>
                    </View>
                    <View>
                        <Card className="card">
                            <div>
                                <Text variant="featured-4">
                                    Elevtarvle
                                </Text>
                                <div style={{ marginTop: '10px' }}>
                                    <Text variant="body-1">
                                        Her fremkalder du billeder til elevtarvlen. Disse printes via printeren og bestilles ikke via Pixum. Du kan fremkalde flere billeder ad gangen, men de vil blive printet ud på samme ark.
                                    </Text>
                                </div>
                            </div>
                            <Button
                                variant="solid"
                                color="primary"
                                fullWidth
                                onClick={() => navigate('/elevtarvle')}
                            >
                                Fremkald billeder
                            </Button>
                        </Card>
                    </View>
                </Container>
            </main>
        </>
    )
}

export default App
