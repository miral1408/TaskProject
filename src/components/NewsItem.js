import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';


export default function NewsItem({ article, onArchive }) {
    const rightActions = () => (
        <TouchableOpacity onPress={onArchive} style={styles.archiveButton}>
            <Text style={{ color: 'white', fontWeight: '600' }}>Archive</Text>
        </TouchableOpacity>
    );


    return (
        <Swipeable renderRightActions={rightActions}>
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
                    <Text style={styles.meta}>{article.author || 'Unknown author'} • {new Date(article.publishedAt).toLocaleString()}</Text>
                    <Text numberOfLines={3} style={styles.content}>{article.content || article.description || ''}</Text>
                </View>
            </View>
        </Swipeable>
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
    archiveButton: {
      backgroundColor: '#ff3b30',
      justifyContent: 'center',
      alignItems: 'center',
      width: 90,
      marginVertical: 8,
      borderRadius: 8
    }
  });
  