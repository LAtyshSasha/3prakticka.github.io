import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
    const newsData = [
        {
            id: '1',
            title: 'React Native выпустил новую версию',
            content: 'Команда React Native анонсировала выпуск новой версии с улучшенной производительностью и новыми API...',
            date: '15 мая 2024',
            author: 'Команда React Native'
        },
        {
            id: '2',
            title: 'Искусственный интеллект в мобильных приложениях',
            content: 'ИИ продолжает революционизировать мобильную разработку. Новые фреймворки позволяет интегрировать машинное обучение...',
            date: '14 мая 2024',
            author: 'Технологический обозреватель'
        },
        {
            id: '3',
            title: 'Лучшие практики навигации в React Native',
            content: 'Правильная организация навигации - ключ к успешному приложению. Рассмотрим лчшие подходы...',
            date: '13 мая 2024',
            author: 'React Native Developer'
        },
        {
            id: '4',
            title: 'Создание кросс-платформенных приложений',
            content: 'Современные инсттрументы позволяет создавать приложения для IOS и Android из единой ходовой базы...',
            date: '12 мая 2024',
            author: 'Mobile Architect'
        },
    ];
    const renderNewsItem = ({ item }) => (
        <TouchableOpacity
            style={StyleSheet.newsItem}
            onPress={() => navigation.navigate('NewsDetail', {
                id: item.id,
                title: item.title,
                content: item.content,
                date: item.date,
                author: item.author
            })}
        >
            <View style={styles.newsContent}>
                <Text style={styles.newsTitle}>{item.title}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
                <Text style={styles.newsAuthor}>{item.author}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={newsData}
                renderItem={renderNewsItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f0f0f0",
    },
    newsContent: {
        margin: 10,
        flex: 1,
    },
    newsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
        marginBottom: 4,
    },
    newsDate: {
        fontSize:12,
        color: '#666',
        marginBottom: 4,
    },
    newsAuthor: {
        fontSize: 13,
        color: '#CF788E',
        fontWeight: '500',
    },
    separator: {
        height: 3,
        backgroundColor: '#ffffff',
    },
});

export default NewsListScreen;
