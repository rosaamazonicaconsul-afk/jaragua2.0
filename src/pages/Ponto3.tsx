import React from 'react';
import PointPageLayout from '../components/jaragua/PointPageLayout';

const pointData = {
  pointNumber: 3,
  title: 'Rua das Flores',
  subtitle: 'Entre o Real e o Imaginário',
  content: [
    'A Rua das Flores é um dos eixos mais pitorescos de Jaraguá. Suas casas mantêm um padrão de arquitetura popular, com fachadas simples que escondem séculos de histórias de famílias locais e do cotidiano da cidade.',
    'Este local também é o cenário de uma das lendas mais famosas da região: a história de Tereza Bicuda. A narrativa transita entre o fato histórico e o lendário, sendo transmitida por gerações como parte essencial do patrimônio imaterial jaraguense.',
    'Preservar a Rua das Flores é manter viva a escala humana da cidade e o folclore que dá cor e mistério à identidade do povo de Goiás.'
  ],
  images: [
    {
      title: 'Arquitetura Popular',
      url: '/assent/ponto3/img1.png',
      caption: 'Casario típico da Rua das Flores, preservando as características do período colonial.'
    },
    {
      title: 'Memória e Lenda',
      url: '/assent/ponto3/img2.png',
      caption: 'Espaço onde a história de Tereza Bicuda e outras narrativas orais ganham vida.'
    }
  ],
  prevPoint: { page: 'Ponto2', name: 'Beco e Fonte do Galvão' },
  nextPoint: { page: 'Ponto4', name: 'Casa da Cultura' }
};

export default function Ponto3() {
  return <PointPageLayout {...pointData} />;
}