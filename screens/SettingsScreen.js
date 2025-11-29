import {
    View,
    Text,
    StyleSheet
} from 'react-native';
import Ionicon from '@expo/vector-icons/Ionicons';

const SettingsScreen = ({ navigation }) => {
    return (
        <View>
            <Text style={styles.setts}>Настройки не настраиваются</Text>
            <Text style={styles.sorry}>Поймите и простите</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    setts: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
        margin: 10,
    },
    sorry: {
        fontSize: 13,
        color: '#CF788E',
        fontWeight: '500',
        marginLeft: 10,
    },
})

export default SettingsScreen;
