import React, { Component } from 'react';
import {
    Text,
    View,
    StyleSheet,
    ImageBackground,
    StatusBar,
    SafeAreaView,
    Image,
    Alert,
    Platform
} from 'react-native';
import axios from 'axios';

let MapView = null;
let Marker = null;

if (Platform.OS !== 'web') {
    const Maps = require('react-native-maps');
    MapView = Maps.default;
    Marker = Maps.Marker;
}

export default class IssLocationScreen extends Component {
    constructor(props) {
        super(props);
        this.state = {
            location: {},
        };
    }

    componentDidMount() {
        this.getIssLocation();
    }

    getIssLocation = () => {
        axios
            .get('https://api.wheretheiss.at/v1/satellites/25544')
            .then(response => {
                this.setState({ location: response.data });
            })
            .catch(error => {
                Alert.alert(error.message);
            });
    };

    renderMap() {
        if (Platform.OS === 'web' || !MapView || !Marker) {
            return (
                <View style={styles.webFallback}>
                    <Text style={styles.webFallbackText}>
                        Map is only supported on iOS and Android.
                    </Text>
                </View>
            );
        }

        const { latitude, longitude } = this.state.location;

        return (
            <MapView
                style={styles.map}
                region={{
                    latitude: latitude,
                    longitude: longitude,
                    latitudeDelta: 100,
                    longitudeDelta: 100
                }}
            >
                <Marker coordinate={{ latitude: latitude, longitude: longitude }}>
                    <Image
                        source={require('../assets/iss_icon.png')}
                        style={{ height: 50, width: 50 }}
                    />
                </Marker>
            </MapView>
        );
    }

    render() {
        if (Object.keys(this.state.location).length === 0) {
            return (
                <View style={styles.loadingContainer}>
                    <Text>Loading</Text>
                </View>
            );
        }

        return (
            <View style={styles.container}>
                <SafeAreaView style={styles.droidSafeArea} />
                <ImageBackground
                    source={require('../assets/bg.png')}
                    style={styles.backgroundImage}
                >
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>ISS Location</Text>
                    </View>
                    <View style={styles.mapContainer}>
                        {this.renderMap()}
                    </View>
                    <View style={styles.infoContainer}>
                        <Text style={styles.infoText}>
                            Latitude: {this.state.location.latitude}
                        </Text>
                        <Text style={styles.infoText}>
                            Longitude: {this.state.location.longitude}
                        </Text>
                        <Text style={styles.infoText}>
                            Altitude (KM): {this.state.location.altitude}
                        </Text>
                        <Text style={styles.infoText}>
                            Velocity (KM/H): {this.state.location.velocity}
                        </Text>
                    </View>
                </ImageBackground>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    droidSafeArea: {
        marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
    },
    backgroundImage: {
        flex: 1,
        resizeMode: 'cover'
    },
    titleContainer: {
        flex: 0.1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'white'
    },
    mapContainer: {
        flex: 0.7
    },
    map: {
        width: '100%',
        height: '100%'
    },
    webFallback: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    webFallbackText: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center'
    },
    infoContainer: {
        flex: 0.2,
        backgroundColor: 'white',
        marginTop: -10,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 30
    },
    infoText: {
        fontSize: 15,
        color: 'black',
        fontWeight: 'bold'
    }
});