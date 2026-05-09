import React from 'react';
import { View, Text, Image } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Conteudo from './src/componentes/Conteudo';

export default function App() {
  return (
    <View style={estilos.area_fundo}>
      <View style={estilos.area_cabecalho}>
        <Image source={require('./assets/icon.png')} style={estilos.img_cabecalho} />
        <Text style={estilos.titulo_cabecalho}>Componente Slider</Text>
      </View>

      <Conteudo />

      <View style={estilos.area_rodape}>
        <Text style={estilos.rodape_esquerda}>Talissa Ebsen</Text>
        <Text style={estilos.rodape_direita}>08/05/2026</Text>
      </View>
    </View>
  );
}
