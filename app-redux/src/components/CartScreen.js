import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem, clearCart } from '../redux/cartSlice';

export default function CartScreen() {
  const [produto, setProduto] = useState('');

  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const handleAdd = () => {
    if (produto.trim() === '') return;

    dispatch(addItem(produto));
    setProduto('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrinho de Compras</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do produto"
        value={produto}
        onChangeText={setProduto}
      />

      <Button title="Adicionar" onPress={handleAdd} />

      <FlatList
        style={styles.list}
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text>{item}</Text>

            <Button
              title="Remover"
              onPress={() => dispatch(removeItem(item))}
            />
          </View>
        )}
      />

      <Button
        title="Limpar Tudo"
        onPress={() => dispatch(clearCart())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },

  list: {
    marginVertical: 20,
  },

  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
});