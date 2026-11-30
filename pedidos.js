import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const app = initializeApp({
  apiKey: 'AIzaSyDYzP4QqvW8ZQIyYQKn-vaw511FXS2L-7U',
  authDomain: 'adore-restaurante.firebaseapp.com',
  projectId: 'adore-restaurante',
  appId: '1:253423188096:web:d122824038b61ac51f0e65'
});
export const auth = getAuth(app);
export const db = getFirestore(app);
export const statuses = {
  recebido: 'Recebido', preparo: 'Em preparo', entrega: 'Saiu para entrega',
  pronto: 'Pronto para retirada', concluido: 'Concluído', cancelado: 'Cancelado'
};
export const dishes = [
  ['Cozidão de carne',18,'promocao'], ['Bife à cavalo',26,'carnes'],
  ['Picadinho com legumes',22,'carnes'], ['Filé de frango grelhado',22,'carnes'],
  ['Filé com fritas',40,'carnes'], ['Pirarucu à Dorê',27,'pirarucu'],
  ['Pirarucu grelhado com legumes',30,'pirarucu'], ['Pirarucu com banana e queijo no molho branco',34,'pirarucu']
].map(([name,price,category],index)=>({name,price,category,index}));
export const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
