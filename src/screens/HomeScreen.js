import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text, SafeAreaView, FlatList, ActivityIndicator, TextInput, TouchableOpacity } from 'react-native';
import { ArticlesContext } from '../context/ArticlesContext';
import NewsItem from '../components/NewsItem';

export default function HomeScreen({ navigation }) {
    const { articles, loading, error, loadArticles, archiveItem } = useContext(ArticlesContext);
    const [query, setQuery] = useState('');


    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadArticles();
        });
        return unsubscribe;
    }, [navigation]);


    const filtered = useMemo(() => {
        if (!query) return articles;
        const q = query.toLowerCase();
        return articles.filter(a => (a.title || '').toLowerCase().includes(q) || (a.author || '').toLowerCase().includes(q) || (a.content || '').toLowerCase().includes(q));
    }, [articles, query]);


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{ padding: 12, flexDirection: 'row', alignItems: 'center' }}>
                <TextInput
                    placeholder="Search by title, author or content"
                    placeholderTextColor="#888"  
                    value={query}
                    onChangeText={setQuery}
                    style={{ flex: 1, borderWidth: 1, borderRadius: 8, padding: 8,color:'black' }}
                />
                <TouchableOpacity onPress={() => navigation.navigate('Archive')} style={{ marginLeft: 8 }}>
                    <Text style={{ color: 'blue' }}>GO</Text>
                </TouchableOpacity>
            </View>


            {loading && (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" />
                </View>
            )}


            {error && (
                <View style={{ padding: 12 }}>
                    <Text style={{ color: 'red' }}>Error: {error}</Text>
                </View>
            )}


            {!loading && !error && (
                <FlatList
                    data={filtered}
                    keyExtractor={item => item.url}
                    renderItem={({ item }) => (
                        <NewsItem article={item} onArchive={() => archiveItem(item)} />
                    )}
                    ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                    contentContainerStyle={{ padding: 12 }}
                    ListEmptyComponent={() => (
                        <View style={{ padding: 20, alignItems: 'center' }}>
                            <Text>No articles found.</Text>
                        </View>
                    )}
                />
            )}
        </SafeAreaView>
    );
}