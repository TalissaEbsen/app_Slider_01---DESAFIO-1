import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  area_fundo: { flex: 1, backgroundColor: 'mediumorchid' },
  barra_topo: { height: 0 },
  area_cabecalho: { backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', paddingVertical: 8 },
  img_cabecalho: { width: 78, height: 78, marginBottom: 8, resizeMode: 'contain' },
  titulo_cabecalho: { fontSize: 20, fontWeight: '700', color: 'crimson' },
  area_conteudo: { flex: 1, backgroundColor: 'mediumorchid', paddingHorizontal: 20, paddingVertical: 16 },
  texto_conteudo: { fontSize: 15, color: 'black', textAlign: 'justify', marginBottom: 12, lineHeight: 20 },
  subtitulo_conteudo: { fontSize: 14, color: 'black', textAlign: 'left', marginBottom: 8 },
  inputNome_conteudo: { backgroundColor: 'white', fontSize: 14, color: 'black', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12 },
  slider1: { width: '100%', height: 40, marginBottom: 10 },
  slider2: { width: '100%', height: 40, marginBottom: 16 },
  botao_conteudo: { backgroundColor: 'crimson', borderRadius: 24, paddingVertical: 12, paddingHorizontal: 28, alignItems: 'center', marginTop: 8, alignSelf: 'center' },
  texto_botao: { color: 'white', fontWeight: '700', fontSize: 16, textAlign: 'center' },
  area_rodape: { flexDirection: 'row', backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6, paddingHorizontal: 12 },
  rodape_esquerda: { color: 'white', fontSize: 14, fontWeight: 'bold', textAlign: 'left', flex: 1 },
  caixa_conteudo: { backgroundColor: 'lightyellow', padding: 16, borderRadius: 10, marginBottom: 14, borderWidth: 1, borderColor: 'gold' },
  rodape_direita: { color: 'white', fontSize: 14, fontWeight: 'bold', textAlign: 'right', flex: 1 },
});

export { estilos };
