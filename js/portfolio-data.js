/*
  PORTFÓLIO — LISTA DE PROJETOS
  Cada projeto tem:
  - id: nome curto (é também o nome da pasta em img/portfolio/)
  - cat: categoria principal → marcas | automovel | retratos | eventos
  - also: outras categorias onde também aparece (opcional)
  - featured: true → aparece em "Trabalhos em destaque" na página inicial
  - client: nome do cliente (deixa '' para não mostrar)
  - year, photos (quantas fotos há na pasta: 01.webp, 02.webp…)
  - videos: lista de vídeos do Vimeo, ex: ['1254205200'] ou, para vídeos "não listados", ['1254205200/abc123def4']
    (o número e o código que aparecem no link do vídeo: vimeo.com/1254205200/abc123def4)
  - pt / en: textos em português e inglês
  Para acrescentar um projeto: copia um bloco { … }, muda os dados e põe as fotos em img/portfolio/<id>/
  (01.webp, 02.webp… e capa.webp para o cartão).
*/
const PORTFOLIO_CATEGORIES = {
  marcas:    { pt: 'Marcas e redes sociais',   en: 'Brands & social media' },
  automovel: { pt: 'Automóvel',                en: 'Automotive' },
  retratos:  { pt: 'Retratos e marca pessoal', en: 'Portraits & personal brand' },
  eventos:   { pt: 'Eventos',                  en: 'Events' },
};

const PORTFOLIO = [
  // ---------- MARCAS E REDES SOCIAIS ----------
  {
    id: '8essence', cat: 'marcas', featured: true, client: '8essence', year: 2025, videos: ['1254205200'], photos: 4,
    pt: { title: '8essence', sub: 'Rebrand e lançamento da nova mala', goal: 'Divulgar o rebrand da marca e o lançamento da nova mala de macramé.', tags: ['Fotografia de produto', 'Lifestyle', 'Reel'] },
    en: { title: '8essence', sub: 'Rebrand and new bag launch', goal: 'Announce the brand’s rebrand and the launch of its new macramé bag.', tags: ['Product photography', 'Lifestyle', 'Reel'] },
  },
  {
    id: 'malta', cat: 'marcas', client: '', year: null, videos: ['1254205814'], photos: 0,
    pt: { title: 'Malta', sub: 'Reel de viagem', goal: 'Mostrar a edição de momentos de uma viagem a Malta num Reel dinâmico.', tags: ['Vídeo vertical', 'Edição'] },
    en: { title: 'Malta', sub: 'Travel reel', goal: 'Show how moments from a trip to Malta are edited into a dynamic Reel.', tags: ['Vertical video', 'Editing'] },
  },

  // ---------- AUTOMÓVEL ----------
  {
    id: 'porsche-911', cat: 'automovel', featured: true, client: '', year: 2025, photos: 5,
    pt: { title: 'Porsche 911 Carrera GTS', sub: 'Sessão fotográfica', goal: 'Destacar o design e os detalhes do carro com luz natural ao fim do dia.', tags: ['Fotografia automóvel'] },
    en: { title: 'Porsche 911 Carrera GTS', sub: 'Photo session', goal: 'Highlight the car’s design and details in natural evening light.', tags: ['Automotive photography'] },
  },
  {
    id: 'yamaha-r7', cat: 'automovel', featured: true, client: '', year: 2025, photos: 5,
    pt: { title: 'Yamaha R7', sub: 'Sessão fotográfica', goal: 'Mostrar a mota e o piloto com um ambiente noturno e urbano.', tags: ['Fotografia automóvel'] },
    en: { title: 'Yamaha R7', sub: 'Photo session', goal: 'Show the bike and rider with a moody, urban night feel.', tags: ['Automotive photography'] },
  },
  {
    id: 'golf-gti', cat: 'automovel', client: '', year: 2025, photos: 4,
    pt: { title: 'Volkswagen Golf GTI', sub: 'Sessão fotográfica', goal: 'Destacar o carro e os pormenores do interior e das jantes.', tags: ['Fotografia automóvel'] },
    en: { title: 'Volkswagen Golf GTI', sub: 'Photo session', goal: 'Highlight the car and the details of its interior and wheels.', tags: ['Automotive photography'] },
  },
  {
    id: 'audi-a1', cat: 'automovel', client: '', year: 2024, videos: ['1254202662'], photos: 2,
    pt: { title: 'Audi A1', sub: 'Vídeo cinemático', goal: 'Apresentar o carro num vídeo curto com um visual cinematográfico.', tags: ['Vídeo', 'Edição e cor'] },
    en: { title: 'Audi A1', sub: 'Cinematic video', goal: 'Present the car in a short video with a cinematic look.', tags: ['Video', 'Editing & colour'] },
  },
  {
    id: 'bmw-i4', cat: 'automovel', client: '', year: 2026, photos: 2,
    pt: { title: 'BMW i4', sub: 'Fotografia de rua', goal: '', tags: ['Fotografia automóvel'] },
    en: { title: 'BMW i4', sub: 'Street photography', goal: '', tags: ['Automotive photography'] },
  },

  // ---------- RETRATOS E MARCA PESSOAL ----------
  {
    id: 'goncalo', cat: 'retratos', client: 'Gonçalo Henriques', year: 2026, videos: ['1254199574'], photos: 5,
    pt: { title: 'Gonçalo Henriques', sub: 'Atleta · Personal trainer', goal: 'Criar fotografias e um Reel para a marca pessoal de um atleta, numa só sessão.', tags: ['Fotografia', 'Reel', 'Edição para redes'] },
    en: { title: 'Gonçalo Henriques', sub: 'Athlete · Personal trainer', goal: 'Create photos and a Reel for an athlete’s personal brand in a single session.', tags: ['Photography', 'Reel', 'Social media editing'] },
  },
  {
    id: 'maria-barbosa', cat: 'retratos', client: 'Maria Barbosa', year: 2026, photos: 9,
    pt: { title: 'Maria Barbosa', sub: 'Criadora de conteúdo · Sessão no ginásio', goal: 'Mostrar o outfit Prozis numa sessão fotográfica no ginásio.', tags: ['Fotografia', 'Retrato'] },
    en: { title: 'Maria Barbosa', sub: 'Content creator · Gym session', goal: 'Showcase a Prozis outfit in a gym photo session.', tags: ['Photography', 'Portrait'] },
  },
  {
    id: 'mariana-martins', cat: 'retratos', client: 'Mariana Martins', year: 2026, videos: ['1256830043'], photos: 6,
    pt: { title: 'Mariana Martins', sub: 'Criadora de conteúdo · Belém', goal: 'Criar um showreel de modelo e retratos por Belém, ao fim do dia.', tags: ['Fotografia', 'Reel', 'Direção de pose'] },
    en: { title: 'Mariana Martins', sub: 'Content creator · Belém', goal: 'Create a model showreel and portraits around Belém at golden hour.', tags: ['Photography', 'Reel', 'Posing direction'] },
  },
  {
    id: 'cania-buliga', cat: 'retratos', client: 'Cânia Buliga', year: 2026, photos: 6,
    pt: { title: 'Cânia Buliga', sub: 'Criadora de conteúdo · Lisboa', goal: 'Retratos de marca pessoal nos sítios icónicos do centro de Lisboa, com um estilo de turista.', tags: ['Fotografia', 'Retrato', 'Direção da sessão'] },
    en: { title: 'Cânia Buliga', sub: 'Content creator · Lisbon', goal: 'Personal brand portraits at Lisbon’s iconic spots, with a tourist-style feel.', tags: ['Photography', 'Portrait', 'Session direction'] },
  },
  {
    id: 'surf', cat: 'retratos', client: '', year: null, photos: 5,
    pt: { title: 'Surf ao fim do dia', sub: 'Projeto pessoal', goal: 'Mostrar o estilo das sessões de surf e praia.', tags: ['Fotografia', 'Lifestyle'] },
    en: { title: 'Golden hour surf', sub: 'Personal project', goal: 'Show the style of surf and beach sessions.', tags: ['Photography', 'Lifestyle'] },
  },

  // ---------- EVENTOS ----------
  {
    id: 'formula-student', cat: 'marcas', featured: true, client: '', year: 2025, videos: ['1257035100'], photos: 3,
    pt: { title: 'NFS · Formula Student', sub: 'Marca e redes sociais', goal: 'Criar conteúdo para as redes sociais da equipa e o BPPV (Business Plan Presentation Video) para as competições.', tags: ['Redes sociais', 'Fotografia', 'Vídeo'] },
    en: { title: 'NFS · Formula Student', sub: 'Brand & social media', goal: 'Create social media content for the team and the BPPV (Business Plan Presentation Video) for the competitions.', tags: ['Social media', 'Photography', 'Video'] },
  },
  {
    id: 'sbeauty', cat: 'eventos', client: 'SB – Beauty & Experience', year: 2026, videos: ['1256830796', '1256830790', '1256830762'], photos: 6,
    pt: { title: 'SB Beauty · Open Day', sub: 'Beauty & Experience by Soraia Balsinha', goal: 'Cobrir o Open Day em vídeo e fotografia: 3 Reels (bastidores, evento e produtos) e retratos das parceiras.', tags: ['Cobertura de evento', '3 Reels', 'Fotografia', 'Retratos'] },
    en: { title: 'SB Beauty · Open Day', sub: 'Beauty & Experience by Soraia Balsinha', goal: 'Cover the Open Day on video and photo: 3 Reels (behind the scenes, event and products) and portraits of the partners.', tags: ['Event coverage', '3 Reels', 'Photography', 'Portraits'] },
  },
  {
    id: 'ieom-summit', cat: 'eventos', client: 'IEOM Summit', year: 2025, photos: 6,
    pt: { title: 'IEOM Summit', sub: 'Conferência', goal: 'Registar as apresentações, os oradores e o ambiente da conferência.', tags: ['Cobertura de evento', 'Fotografia'] },
    en: { title: 'IEOM Summit', sub: 'Conference', goal: 'Capture the talks, speakers and atmosphere of the conference.', tags: ['Event coverage', 'Photography'] },
  },
  {
    id: 'medicina-dentaria', cat: 'eventos', client: 'FaceIn', year: null, videos: ['1254406372', '1254406349'], photos: 3,
    pt: { title: 'Curso FaceIn', sub: 'Harmonização Orofacial', goal: 'Registar os momentos do curso de Harmonização Orofacial e a entrega de diplomas.', tags: ['Cobertura de evento', 'Fotografia', 'Vídeo'] },
    en: { title: 'FaceIn Course', sub: 'Orofacial Harmonization', goal: 'Capture the Orofacial Harmonization course and the diploma ceremony.', tags: ['Event coverage', 'Photography', 'Video'] },
  },
  {
    id: 'fernando-daniel', cat: 'eventos', client: 'Fernando Daniel', year: 2024, photos: 2,
    pt: { title: 'Fernando Daniel', sub: 'Concerto ao vivo', goal: '', tags: ['Fotografia de concerto'] },
    en: { title: 'Fernando Daniel', sub: 'Live concert', goal: '', tags: ['Concert photography'] },
  },
  {
    id: 'dj', cat: 'eventos', client: '', year: null, photos: 3,
    pt: { title: 'DJ set', sub: 'Atuação ao vivo', goal: 'Registar a atuação e o ambiente do evento, do fim de tarde à noite.', tags: ['Cobertura de evento', 'Fotografia'] },
    en: { title: 'DJ set', sub: 'Live performance', goal: 'Capture the performance and the atmosphere, from late afternoon into the night.', tags: ['Event coverage', 'Photography'] },
  },
];
