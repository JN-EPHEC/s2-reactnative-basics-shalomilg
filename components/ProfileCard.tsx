import React from "react";
import { Image, StyleSheet, Text, View } from "react-native"; // ← Ajoute View et Image

// Define the props interface for type safety
interface ProfileCardProps {
  name: string;
  jobTitle: string;
  imageUrl: string;
}

// The component receives 'props' as an argument.
// We use destructuring to get the values we need directly.
const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  jobTitle,
  imageUrl,
}) => {
  return (
    <View style={styles.card}>
      <Image 
        source={{ uri: imageUrl }} 
        style={styles.image}
      />
      
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.jobTitle}>{jobTitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
  backgroundColor: "#fff",
  borderRadius: 16,
  padding: 20,
  margin: 16,
  flexDirection: "row",
  alignItems: "center",
  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.2)",  // Nouvelle méthode
  elevation: 5,  // Pour Android
},

  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  textContainer: {
    marginLeft: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  jobTitle: {
    fontSize: 16,
    color: "gray",
  },
});

export default ProfileCard;
