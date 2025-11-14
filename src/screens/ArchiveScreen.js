import React, { useContext } from 'react';
import { SafeAreaView, FlatList, View, Text } from 'react-native';
import { ArticlesContext } from '../context/ArticlesContext';
import ArchivedItem from '../components/ArchivedItem';


export default function ArchiveScreen() {
    const { archived, restoreItem } = useContext(ArticlesContext);


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <FlatList
                data={archived}
                keyExtractor={item => item.url}
                renderItem={({ item }) => <ArchivedItem article={item} onRestore={() => restoreItem(item)} />}
                contentContainerStyle={{ padding: 12 }}
                ListEmptyComponent={() => (
                    <View style={{ padding: 20, alignItems: 'center' }}>
                        <Text>No archived items.</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}