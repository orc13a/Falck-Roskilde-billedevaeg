import { useNavigate } from 'react-router-dom';
import { Container, Text, View, MenuItem } from "reshaped";

import '../css/Header.css';

function Header({isActive}) {
    const navigate = useNavigate();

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
                        <MenuItem selected={isActive === 'personale-væg'} onClick={() => {navigate('/pv')}}>
                            Personale væg
                        </MenuItem>
                        <MenuItem selected={isActive === 'elevtarvle'} onClick={() => {navigate('/elevtarvle')}}>
                            Elevtarvle
                        </MenuItem>
                    </View>
                </View>
            </Container>
        </nav>
    );
}

export default Header;