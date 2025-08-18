import React, { useState } from 'react';
import { View, Button, FlatList, StyleSheet, Image } from 'react-native';
import Header from '../components/Header';
import Hero from '../components/Hero';
import DishCard from '../components/DishCard';


//I illustrated my own placeholder images for this, Mostly because i know the uni is big on copyright
//but also because it saves me time (which i have very little of)
//Yes dear reader (probably miss Khan, Hi miss) The assignment is due in 15 mins and i am not yet done

const dishes = [
  { id: '1', name: 'Burger', category: 'Mains', description: 'Juicy beef patty with lettuce, tomato, and cheese', price: 1600, image: require('../images/cake.png') },
  { id: '2', name: 'Fries', category: 'Starters', description: 'Crispy golden fries with a side of ketchup', price: 500,  image: require('../images/cake.png') },
  { id: '3', name: 'Ice Cream', category: 'Desserts', description: 'Vanilla ice cream scoop with chocolate syrup', price: 120,  image: require('../images/cake.png') },
  { id: '4', name: 'Special Pizza', category: 'Specials', description: 'Thin crust pizza with extra toppings', price: 2000,  image: require('../images/cake.png') },
  { id: '5', name: 'Caesar Salad', category: 'Starters', description: 'Fresh romaine with Caesar dressing and croutons', price: 700,  image: require('../images/cake.png') },
  { id: '6', name: 'Grilled Chicken', category: 'Mains', description: 'Marinated chicken breast grilled to perfection', price: 1000,  image: require('../images/cake.png') },
  { id: '7', name: 'Chocolate Cake', category: 'Desserts', description: 'Rich chocolate cake with frosting', price: 400,  image: require('../images/cake.png') },
  { id: '8', name: 'Seafood Platter', category: 'Specials', description: 'A mix of shrimp, fish, and calamari', price: 2000,  image: require('../images/cake.png') },
  { id: '9', name: 'Baked Macaroni', category: 'Starters', description: 'Baked macaroni with cheese', price: 500,  image: require('../images/cake.png') },
];


export default function HomeScreen({ navigation, user, setUser }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const filteredDishes = dishes.filter(
    (dish) =>
      dish.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === '' || dish.category === filter)
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Header title="GT Top Kitchen" />

      {}
      <Hero description="Search our collection of items." search={search} setSearch={setSearch} />

      <View style={styles.categories}>
        {['Starters', 'Mains', 'Desserts', 'Specials'].map((cat) => (
          <Button key={cat} title={cat} onPress={() => setFilter(cat)} />
        ))}
        <Button title="All" onPress={() => setFilter('')} />
      </View>

      <FlatList
  data={filteredDishes}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <DishCard
      name={item.name}
      category={item.category}
      description={item.description}
      price={item.price}
      image={item.image}
    />
  )}
/>

    </View>
  );
}

const styles = StyleSheet.create({
  categories: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
});
