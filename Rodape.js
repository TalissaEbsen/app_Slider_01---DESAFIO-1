import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Rodape() {
  const autor = 'Talissa Ebsen';
  const data = '08/05/2026';
  return (
    <View style={estilos.area_rodape}>
      <Text style={estilos.rodape_esquerda}>{autor}</Text>
      <Text style={estilos.rodape_direita}>{data}</Text>
    </View>
  );
}

export default Rodape;
