import React from 'react';
import PointPageLayout from '../components/jaragua/PointPageLayout';

const pointData = {
  pointNumber: 4,
  title: 'Casa da Cultura',
  subtitle: 'Palácio de Inverno e Memória Legislativa',
  content: [
    'O imponente casarão que hoje abriga a Casa da Cultura Padre Silvestre é um dos exemplares mais refinados da arquitetura oficial de Jaraguá. Conhecido historicamente como "Palácio de Inverno", o local já foi sede do governo em períodos de transferência.',
    'Além de sua função administrativa, o prédio serviu como Câmara Municipal, sendo o palco de grandes decisões políticas que moldaram o destino da região ao longo dos séculos XIX e XX.',
    'Atualmente, o espaço funciona como um centro cultural, guardando documentos, mobiliários e exposições que narram a trajetória institucional e artística da cidade.'
  ],
  images: [
    {
      title: 'Fachada do Casarão',
      url: '/assent/ponto4/img1.png',
      caption: 'A imponência arquitetônica da Casa da Cultura, um marco do centro histórico.'
    }
  ],
  prevPoint: { page: 'Ponto3', name: 'Rua das Flores' },
  nextPoint: { page: 'Ponto5', name: 'Igreja da Penha' }
};

export default function Ponto4() {
  return <PointPageLayout {...pointData} />;
}