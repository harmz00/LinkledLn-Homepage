import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Fontisto from '@expo/vector-icons/Fontisto';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export const Avatar = ({ imageUrl }) => {
  return (
    <Image
      source={ imageUrl }
      style={styles.avatar}
    />
  );
};


export const PostCard = ({ name, title, time, content, image, profileImage }) => {
  const [showMore, setShowMore] = useState(false);

  const shortText = content.substring(0, 100);
  const displayText = showMore ? content : shortText + '...';

  return (
    <View style={styles.post}>
      <View style={styles.header}>
        <Avatar imageUrl={profileImage} />
        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>
      </View>

      <Text style={styles.content}>{displayText}</Text>
      
      {content.length > 100 && (
        <TouchableOpacity onPress={() => setShowMore(!showMore)}>
          <Text style={styles.seeMore}>
            {showMore ? 'see less' : 'see more'}
          </Text>
        </TouchableOpacity>
      )}

      {image && <Image source={image} style={styles.image} />}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.button}>
          <Fontisto name="like" size={17} color="#585C60" />
          <Text style={styles.buttonText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <FontAwesome name="commenting" size={17} color="#585C60" />
          <Text style={styles.buttonText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <FontAwesome name="share-square-o" size={17} color="#585C60" />
          <Text style={styles.buttonText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  post: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  info: {
    marginLeft: 10
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16
  },
  title: {
    fontSize: 12,
    color: '#666'
  },
  time: {
    fontSize: 11,
    color: '#999'
  },
  content: {
    fontSize: 14,
    marginBottom: 5
  },
  seeMore: {
    color: '#0077b5',
    marginBottom: 10
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 10
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 10
  },
  button: {
    flexDirection:'column',
    alignItems: 'center',
  },
  buttonText: {
    color: '#585C60',
    fontSize: 16,
    fontWeight: '500',
    paddingTop: 2
  }
});

export default PostCard;