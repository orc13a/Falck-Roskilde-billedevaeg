import { Container, Grid, View } from "reshaped";

function PvImageGenerator() {
    return (
        <Container>
            <Grid columns={3} gap={3}>
                <Grid.Item rowSpan={30} colSpan={1}>
                    <View backgroundColor="neutral" borderRadius="medium" height="100%">

                    </View>
                </Grid.Item>
                <Grid.Item rowSpan={30} colSpan={2}>
                    <View backgroundColor="neutral-faded" borderRadius="medium" height="100%">

                    </View>
                </Grid.Item>
            </Grid>
        </Container>
    );
}

export default PvImageGenerator;