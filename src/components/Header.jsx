import { Button, Container, Text, View, MenuItem } from "reshaped";

import '../css/Header.css';

function Header() {
    return (
        <nav>
            <Container>
                <View className="container">
                    <View>
                        <Text variant="featured-3" className="title">
                            Personale billeder
                        </Text>
                        <Text variant="featured-6" className="subtitle">
                            Falck Roskilde
                        </Text>
                    </View>
                    <View className="button-container">
                        <MenuItem color="primary">
                            Personale væg
                        </MenuItem>
                        <MenuItem>
                            Elevtarvle
                        </MenuItem>
                    </View>
                </View>
            </Container>
        </nav>
    );
}

export default Header;