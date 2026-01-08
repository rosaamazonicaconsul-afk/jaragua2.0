import React from 'react';
import PointPageLayout from '../components/jaragua/PointPageLayout';

const pointData = {
  pointNumber: 5,
  title: 'Igreja da Penha',
  subtitle: 'A Matriz e a Fé Jaraguense',
  content: [
    'A Igreja Matriz de Nossa Senhora da Penha é o coração religioso tradicional de Jaraguá. Erguida em um dos pontos mais altos da região central, sua torre domina a paisagem urbana há séculos.',
    'Diferente da Igreja do Rosário, a Matriz da Penha era frequentada historicamente pela elite local. O interior guarda retábulos e elementos decorativos que demonstram a riqueza e a influência da Igreja Católica na colonização de Goiás.',
    'A festa em honra à padroeira é um dos eventos mais importantes do calendário cultural da cidade, reunindo milhares de fiéis e mantendo ritos que remontam ao período setecentista.'
  ],
  images: [
    {
      title: 'A Matriz da Penha',
      url: '/assent/ponto5/img1.png',
      caption: 'Vista externa da Igreja Matriz, padroeira de Jaraguá.'
    },
    {
      title: 'Altar-Mor',
      url: '/assent/ponto5/img2.png',
      caption: 'Detalhes do interior da igreja que refletem a arte sacra colonial brasileira.'
    }
  ],
  prevPoint: { page: 'Ponto4', name: 'Casa da Cultura' },
  nextPoint: null // Final do percurso
};

export default function Ponto5() {
  return <PointPageLayout {...pointData} />;
}