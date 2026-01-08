import React from 'react';
import PointPageLayout from '../components/jaragua/PointPageLayout';

const pointData = {
  pointNumber: 1,
  title: 'Praça do Rosário',
  subtitle: 'Religiosidade e Resistência Afro-Brasileira',
  content: [
    'A Praça do Rosário é o epicentro da memória negra em Jaraguá. Aqui, a Irmandade de Nossa Senhora do Rosário e São Benedito construiu seu templo, tornando-se um espaço de acolhimento para a população negra.',
    'As recentes escavações arqueológicas de 2024 trouxeram à luz fundamentos da antiga estrutura, confirmando a importância histórica deste solo onde a fé e a resistência cultural se fundem há séculos.',
    'Hoje, o local permanece como um símbolo vivo da luta pela preservação do patrimônio afro-diaspórico em Goiás.'
  ],
  images: [
    {
      title: 'Igreja do Rosário',
      url: '/assent/ponto1/img1.png',
      caption: 'A Igreja reconstruída, mantendo a tradição das festividades da Irmandade.'
    },
    {
      title: 'Descobertas Arqueológicas',
      url: '/assent/ponto1/img2.png',
      caption: 'Vestígios encontrados em 2024 que revelam a antiguidade da ocupação deste espaço.'
    }
  ],
  prevPoint: null,
  nextPoint: { page: 'Ponto2', name: 'Beco e Fonte do Galvão' }
};

export default function Ponto1() {
  return <PointPageLayout {...pointData} />;
}