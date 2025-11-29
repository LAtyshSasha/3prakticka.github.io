import { View, Text, Image, SafeAreaView, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from "@expo/vector-icons";

const App = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Image
                    style={styles.avatar}
                    source={{ uri: 'https://i.pinimg.com/originals/8a/b7/ff/8ab7ffa95a3f975d16ffb0895241f9d9.jpg' }}
                />
                <View style={styles.textContainer}>
                    <Text style={styles.name}>Статная Кэт</Text>
                    <Text style={styles.title}>Frontend Developer</Text>
                    <Text style={styles.bio}>Принимаю плату в виде корма!</Text>
                    <Text style={styles.bio}>Работаю только в ночное время суток.</Text>
                </View>
                <View style={styles.skills}>
                  <Text style={styles.txtSkills}>Помогаю</Text>
                  <Text style={styles.txtSkills}>Болтаю</Text>
                  <Text style={styles.txtSkills}>Мешаю</Text>
                </View>
                <View style={styles.boxBtn}>
                    <Pressable style={styles.subBtn}>
                        <Text style={styles.txtBtn}>ПОДПИСАТЬСЯ</Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    skills: {
      paddingVertical: 6,
      width: `auto`,
      flexDirection: "row",
      flexWrap: `wrap`,
      justifyContent: `center`,
      alignItems: `center`,
      gap: 20,
      marginBottom: 16,
    },
    txtSkills: {
      color: "white",
      backgroundColor: "#753D71",
      padding: 8,
      paddingHorizontal: 15,
      borderRadius: 50,
    },
    txtBtn: {
      fontWeight: "600",
      color: "white",
    },
    subBtn: {
      backgroundColor: "#CF788E",
      paddingVertical: 12,
      paddingHorizontal: 32,
      borderRadius: 8,
      marginTop: 8,
    },
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f0f0f0",
    },
    card: {
      margin: 15,
      backgroundColor: "white",
      borderRadius: 16,
      padding: 20,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 5,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 16
    },
    textContainer: {
      alignItems: "center",
      marginBottom: 16,
    },
    name: {
      textAlign: 'center',
      marginLeft: 5,
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 4
    },
    title: {
      fontWeight: "500",
      fontSize: 16,
      color: "#CF788E",
      marginBottom: 8,
      textAlign: "center",
    },
    bio: {
      fontSize: 14,
      color: '#888',
      textAlign: 'center'
    },
});

export default App;
