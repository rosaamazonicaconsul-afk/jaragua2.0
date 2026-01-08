import React from 'react';
import PointPageLayout from '../components/jaragua/PointPageLayout';

const pointData = {
  pointNumber: 2,
  title: 'Beco e Fonte do Galvão',
  subtitle: 'O Caminho da Água e o Trabalho Invisível',
  content: [
    'Este beco era a via principal por onde as lavadeiras e carregadores de água, majoritariamente negros, sustentavam o cotidiano da cidade no período colonial.',
    'A Fonte do Galvão servia como o grande reservatório da comunidade, sendo também um local de encontro e troca de informações entre os escravizados e libertos que ali trabalhavam.',
    'Caminhar por este beco hoje é reconhecer o esforço físico daqueles que garantiram a subsistência de Jaraguá por gerações.'
  ],
  images: [
    {
      title: 'O Calçamento de Pedras',
      url: '/assent/ponto2/img1.png',
      caption: 'Pedras irregulares que guardam as marcas do tempo e do trabalho histórico.'
    }
  ],
  prevPoint: { page: 'Ponto1', name: 'Praça do Rosário' },
  nextPoint: { page: 'Ponto3', name: 'Rua das Flores' }
};

export default function Ponto2() {
  return <PointPageLayout {...pointData} />;
}