/**
 * Lugares visitados, um por entrada. Fonte: notas de viagem do vault
 * (03-Resources/Trips), cujo frontmatter traz `start`, `end` e `loc`.
 *
 * `lat`/`lon` são as coordenadas da cidade — o quarto decimal não muda nada
 * numa vista de mundo; o que importa é o ponto cair na cidade certa.
 */
export interface Travel {
  /** Cidade ou região. É o rótulo do marcador e da lista. */
  place: string;
  country: string;
  lat: number;
  lon: number;
  /** Ano da viagem; a lista é ordenada do mais recente para o mais antigo. */
  year: number;
  /** Uma linha sobre a viagem. Opcional. */
  note?: string;
}

export const travels: Travel[] = [
  { place: "Garibaldi", country: "Brasil", lat: -29.3819, lon: -51.9439, year: 2026, note: "WTICIFES 2026, de 4 a 6 de agosto; apresentação do Commit2GemPress." },
  { place: "Goiânia", country: "Brasil", lat: -16.6869, lon: -49.2648, year: 2026, note: "SBIE 2026 (CBIE), de 5 a 9 de outubro, no Castro's Park Hotel. Ida em 04/10: ônibus Pelotas–Porto Alegre e voo até Goiânia, volta em 10/10." },
  { place: "Brasília", country: "Brasil", lat: -15.7939, lon: -47.8828, year: 2025, note: "De 16 a 19 de março: final do Hackathon de Tecnologias Disruptivas para Segurança Pública, do MJSP, com o S.O.S. Mental." },
  { place: "Garibaldi", country: "Brasil", lat: -29.3819, lon: -51.9439, year: 2025, note: "De 16 a 20 de setembro, no Dall'Onder Ski Hotel, com Roberta, Cássia e Jorge. Viagem de carro; aniversário da Cássia e do casamento." },
  { place: "Porto Alegre", country: "Brasil", lat: -30.0285, lon: -51.2343, year: 2025, note: "De 5 a 9 de agosto, na Cidade da Advocacia." },
  { place: "Igrejinha", country: "Brasil", lat: -29.5725, lon: -50.79, year: 2023 },
  { place: "Arraial d'Ajuda", country: "Brasil", lat: -16.4714, lon: -39.0644, year: 2022 },
  { place: "Gramado", country: "Brasil", lat: -29.3788, lon: -50.873, year: 2018, note: "De 1º a 3 de agosto de 2018." },
  { place: "Montevidéu", country: "Uruguai", lat: -34.9011, lon: -56.1645, year: 2017, note: "De 17 a 20 de agosto." },
  { place: "Bombinhas", country: "Brasil", lat: -27.1394, lon: -48.5139, year: 2016, note: "De 5 a 9 de fevereiro, com Cássia, Jorge e Jamila." },
  { place: "Arraial d'Ajuda", country: "Brasil", lat: -16.4714, lon: -39.0644, year: 2015, note: "De 21 a 28 de setembro." },
  { place: "Montevidéu", country: "Uruguai", lat: -34.9011, lon: -56.1645, year: 2015, note: "De 13 a 16 de agosto, com Cássia, Jorge e Roberta." },
  { place: "Punta Cana", country: "República Dominicana", lat: 18.5818, lon: -68.4043, year: 2014, note: "De 20 a 28 de maio." },
  { place: "Porto de Galinhas", country: "Brasil", lat: -8.5144, lon: -35.0, year: 2013, note: "Nordestão, de 1º a 13 de junho: Natal, João Pessoa e Porto de Galinhas na mesma viagem." },
  { place: "João Pessoa", country: "Brasil", lat: -7.1195, lon: -34.845, year: 2013, note: "Nordestão." },
  { place: "Natal", country: "Brasil", lat: -5.7945, lon: -35.211, year: 2013, note: "Nordestão." },
  { place: "Cassino", country: "Brasil", lat: -32.4667, lon: -52.5333, year: 2013, note: "De 8 a 11 de janeiro, na Pousada Blumengarten." },
  { place: "Maceió", country: "Brasil", lat: -9.6658, lon: -35.7353, year: 2012, note: "De 27 de março a 4 de abril, com Roberta, Rosane e Vader." },
  { place: "Cassino", country: "Brasil", lat: -32.4667, lon: -52.5333, year: 2012, note: "De 10 a 13 de janeiro, no Hotel Atlântico Praia, viagem feita só com cupom do Peixe Urbano." },
];

/** Países distintos, na ordem em que aparecem. */
export const countriesVisited = [...new Set(travels.map((t) => t.country))];

/**
 * Provedor do mapa. O Leaflet não fica preso ao provedor: trocar aqui muda os
 * tiles e a atribuição. Alternativas sem chave de API:
 *   OSM padrão    https://tile.openstreetmap.org/{z}/{x}/{y}.png
 *   OSM Alemanha  https://tile.openstreetmap.de/{z}/{x}/{y}.png
 *   CARTO claro   https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png
 * O tile público do OpenStreetMap exige atribuição e é para uso de baixo volume.
 */
export const mapTiles = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
};
