
import React, { useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import MenuCard from '../../components/MenuCard';

export default function HomeScreen() {

  // Food Menu Data
  const menuItems = [
    {
      id: '1',
      name: 'Chicken Burger',
      price: 250,
      details: 'Fresh and delicious chicken burger',
      icon: 'hamburger'
    },
    {
      id: '2',
      name: 'Pizza',
      price: 500,
      details: 'Cheese pizza with special toppings',
      icon: 'pizza'
    },
    {
      id: '3',
      name: 'French Fries',
      price: 150,
      icon: 'french-fries'
    },
    {
      id: '4',
      name: 'Chicken Sandwich',
      price: 200,
      details: 'Fresh chicken sandwich',
      icon: 'sandwich'
    },
    {
      id: '5',
      name: 'Cold Drink',
      price: 80,
      icon: 'cup'
    }
  ];

  // State Variables
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);

  // Add Item to Order
  const handleAddToOrder = (price) => {

    setItemCount(previous => previous + 1);

    setTotal(previous => previous + price);

  };

  // Clear Order
  const handleClear = () => {

    setItemCount(0);

    setTotal(0);

  };

  return (

    <View style={styles.container}>

      {/* Cafe Name */}
      <Text style={styles.heading}>
        Campus Bites
      </Text>

      <Text style={styles.subtitle}>
        Delicious Food, Happy Moments!
      </Text>

      {/* Menu Item Count */}
      <Text style={styles.count}>
        {menuItems.length} items on the menu
      </Text>

      {/* Food Menu List */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            icon={item.icon}

            onPress={() =>
              handleAddToOrder(item.price)
            }
          />

        )}

        ListEmptyComponent={
          <Text style={styles.empty}>
            No items found
          </Text>
        }
      />

      {/* Order Summary */}
      <View style={styles.orderContainer}>

        <Text style={styles.orderHeading}>
          My Order
        </Text>

        <View style={styles.summaryRow}>

          <Text style={styles.orderText}>
            Items: {itemCount}
          </Text>

          <Text style={styles.orderText}>
            Total: Rs. {total}
          </Text>

        </View>

        {/* Clear Order Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleClear}
        >

          <Text style={styles.buttonText}>
            Clear Order
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}

// Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
    paddingTop: 55
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1E3A5F',
    marginBottom: 5
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    marginBottom: 20
  },

  count: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333333'
  },

  empty: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 30
  },

  orderContainer: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    marginTop: 10,
    marginBottom: 10,
    elevation: 3
  },

  orderHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A5F',
    marginBottom: 12
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  orderText: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600'
  },

  button: {
    backgroundColor: '#E74C3C',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  }

});
