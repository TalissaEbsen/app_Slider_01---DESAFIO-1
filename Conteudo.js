import React, { useState } from 'react';
import { View, Text, TextInput, TouchableHighlight } from 'react-native';
import Slider from '@react-native-community/slider';
import { estilos } from '../styleSheet/estilos';

function Conteudo() {
  const texto = 'O componente Slider permite que o usuario escolha um valor de um intervalo predefinido de valores, arrastando um botao ao longo de uma linha do controle deslizante';
  const [corFundoCxTxt] = useState('white');
  const [nomeUsr, setNomeUsr] = useState('');
  const [corTexto, setCorTexto] = useState('black');
  const [corFundoConteudo, setCorFundoConteudo] = useState('mediumorchid');

  const coresTexto = ['black', 'white', 'navy', 'darkgreen', 'darkred', 'indigo', 'gold', 'lavender'];
  const coresFundo = ['mediumorchid', 'plum', 'orchid', 'thistle', 'violet', 'lavenderblush', 'mistyrose', 'lightpink'];

  // foco visual removido: input mantém fundo branco conforme solicitado

  function alteraNomeUsr(nomeUsuario) {
    setNomeUsr(nomeUsuario);
  }

  function deslizaSlider1() {
    const indice = Math.floor(Math.random() * coresTexto.length);
    setCorTexto(coresTexto[indice]);
  }

  function deslizaSlider2() {
    const indice = Math.floor(Math.random() * coresFundo.length);
    setCorFundoConteudo(coresFundo[indice]);
  }

  function verifica() {
    if (nomeUsr !== '') {
      setCorTexto(coresTexto[Math.floor(Math.random() * coresTexto.length)]);
    }
  }

  return (
    <View style={[estilos.area_conteudo, { backgroundColor: corFundoConteudo }]}> 
      <View style={estilos.caixa_conteudo}>
        <Text style={[estilos.texto_conteudo, { color: corTexto }]}>{texto}</Text>
        <Text style={estilos.subtitulo_conteudo}>Digite seu nome:</Text>
        <TextInput style={[estilos.inputNome_conteudo, { backgroundColor: corFundoCxTxt }]} value={nomeUsr} onChangeText={alteraNomeUsr} placeholder="Digite seu nome" placeholderTextColor="gray" />
        <Text style={[estilos.subtitulo_conteudo, { textAlign: 'left' }]}>Deslize o slider 1:</Text>
        <Slider style={estilos.slider1} step={5} minimumValue={0} maximumValue={100} onValueChange={deslizaSlider1} minimumTrackTintColor="red" maximumTrackTintColor="red" thumbTintColor="deepskyblue" />
        <Text style={[estilos.subtitulo_conteudo, { textAlign: 'left' }]}>Deslize o slider 2:</Text>
        <Slider style={estilos.slider2} step={10} minimumValue={0} maximumValue={100} minimumTrackTintColor="red" maximumTrackTintColor="red" onValueChange={deslizaSlider2} thumbTintColor="deepskyblue" />
        <TouchableHighlight onPress={verifica} style={estilos.botao_conteudo} underlayColor="#9b1f2b">
          <Text style={estilos.texto_botao}>CLIQUE AQUI</Text>
        </TouchableHighlight>
      </View>
    </View>
  );
}

export default Conteudo;
