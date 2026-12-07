
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function MenuCard({
  name,
  price,
  details,
  icon,
  onPress
}) {

  return (

    <TouchableOpacity onPress={onPress}>

      <View style={styles.card}>

        {/* Food Icon and Name */}
        <View style={styles.header}>

          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name={icon || 'food'}
              size={35}
              color="#E67E22"
            />
          </View>

          <View style={styles.info}>

            <Text style={styles.name}>
              {name}
            </Text>

            <Text style={styles.price}>
              Rs. {price}
            </Text>

          </View>

        </View>

        {/* Food Details */}
        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

      </View>

    </TouchableOpacity>

  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 3
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  iconContainer: {
    width: 55,
    height: 55,
    backgroundColor: '#FFF1E5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },

  info: {
    flex: 1
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A5F',
    marginBottom: 5
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'green'
  },

  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 10
  }

});
