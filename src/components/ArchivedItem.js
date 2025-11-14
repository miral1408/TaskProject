import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function ArchivedItem({ article, onRestore }) {
    return (
        <View style={styles.container}>
            {article.urlToImage ? (
                <Image source={{ uri: article.urlToImage }} style={styles.image} />
            ) : (
                <View style={[styles.image, { justifyContent: 'center', alignItems: 'center' }]}>
                    <Text>No Image</Text>
                </View>
            )}

            <View style={{ flex: 1, paddingLeft: 8 }}>
                <Text style={styles.title}>{article.title}</Text>
                <Text style={styles.meta}>
                    {article.author || 'Unknown author'} •{' '}
                    {new Date(article.publishedAt).toLocaleString()}
                </Text>

                <Text numberOfLines={2} style={styles.content}>
                    {article.content || article.description || ''}
                </Text>

                <TouchableOpacity onPress={onRestore} style={styles.restoreButton}>
                    <Text style={{ color: 'white' }}>Restore</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        elevation: 2,
        marginBottom: 8
    },
    image: {
        width: 100,
        height: 80,
        borderRadius: 6,
        backgroundColor: '#eee'
    },
    title: {
        fontSize: 16,
        fontWeight: '600'
    },
    meta: {
        fontSize: 12,
        color: '#666',
        marginTop: 4
    },
    content: {
        fontSize: 14,
        marginTop: 6,
        color: '#333'
    },
    restoreButton: {
        marginTop: 8,
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#0a84ff',
        borderRadius: 6
    }
});
