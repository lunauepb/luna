// Conteúdo editável do site: textos e listas usados pelas páginas e pelo rodapé.
// Os componentes (componentes/) e o js/main.js leem tudo daqui, por window.LUNA.
window.LUNA = (() => {
  const WORDS = ['produto', 'sistema', 'aplicativo', 'chatbot'];

  const SERVICES = [
    { title: 'Desenvolvimento de software', chip: 'Software sob medida',
      desc: 'Sites, sistemas personalizados, plataformas web, aplicativos e portais.',
      items: ['Sites institucionais, landing pages e plataformas web', 'Sistemas personalizados para a sua operação', 'Aplicativos Android e iOS', 'Portais e áreas do cliente'],
      paraQuem: 'Negócios locais, empresas, startups e projetos sociais' },
    { title: 'Automação de processos', chip: 'Automação',
      desc: 'Automatização de planilhas, integrações entre sistemas, tarefas repetitivas e rotinas administrativas.',
      items: ['Planilhas e cadastros que se atualizam sozinhos', 'Integração entre sistemas e ferramentas que você já usa', 'Envio automático de avisos, documentos e confirmações', 'Rotinas administrativas sem trabalho manual repetitivo'],
      paraQuem: 'Quem perde horas com trabalho manual' },
    { title: 'Inteligência artificial', chip: 'Inteligência artificial',
      desc: 'Chatbots, assistentes inteligentes, agentes de IA e processamento de documentos.',
      items: ['Chatbots de atendimento no WhatsApp e no site', 'Assistentes inteligentes para a equipe', 'Agentes de IA que executam tarefas', 'Leitura e extração de dados de documentos'],
      paraQuem: 'Atendimento, operações e documentos' },
    { title: 'Dados e dashboards', chip: 'Dados e dashboards',
      desc: 'Painéis de indicadores, relatórios automáticos e análise de dados para apoiar decisões.',
      items: ['Dashboards em Power BI, Looker Studio ou web', 'Painéis de indicadores (KPIs) para acompanhar resultados', 'Relatórios automáticos a partir de planilhas e bancos', 'Tratamento e análise de dados para apoiar decisões'],
      paraQuem: 'Gestores que querem decidir com base em dados' },
    { title: 'Consultoria tecnológica', chip: 'Consultoria',
      desc: 'Diagnóstico de problemas, levantamento de requisitos e planejamento de soluções digitais.',
      items: ['Diagnóstico de gargalos e oportunidades digitais', 'Levantamento de requisitos e escopo do projeto', 'Planejamento e arquitetura de soluções digitais', 'Escolha das tecnologias e ferramentas certas'],
      paraQuem: 'Quem quer planejar antes de investir' }
  ];

  const CASES = [
    { name: '[Nome do projeto]', client: '[Cliente] · Plataforma de agendamento de aulas e pagamentos.', type: 'Software sob medida', metric: '[+00%]', label: '[métrica de resultado]' },
    { name: '[Nome do projeto]', client: '[Cliente] · Relatórios mensais gerados automaticamente.', type: 'Automação', metric: '[0h]', label: '[economizadas por semana]' },
    { name: '[Nome do projeto]', client: '[Cliente] · Chatbot que responde dúvidas no WhatsApp.', type: 'Inteligência artificial', metric: '[00%]', label: '[das dúvidas resolvidas sem atendente]' },
    { name: '[Nome do projeto]', client: '[Cliente] · App para organizar voluntários e doações.', type: 'Software sob medida', metric: '[0x]', label: '[mais cadastros por mês]' },
    { name: '[Nome do projeto]', client: '[Cliente] · Mapeamento de processos e plano de digitalização.', type: 'Consultoria', metric: '[0x]', label: '[mais pedidos de orçamento]' }
  ];

  const FAQ = [
    ['O que é a LUNA?', 'A LUNA é a Empresa Júnior de Computação da UEPB: estudantes de Ciência da Computação que desenvolvem software, automação e soluções com inteligência artificial para negócios locais, startups, projetos sociais e iniciativas de pesquisa e ensino — com orientação de professores da universidade.'],
    ['Que tipo de projeto vocês fazem?', 'Sites, sistemas sob medida, automações e soluções com IA. Se você precisa ser encontrado no Google, validar um MVP gastando pouco, levar uma causa mais longe ou trocar planilhas por um sistema, a gente desenha a solução junto com você, do primeiro esboço ao produto no ar.'],
    ['Por que contratar uma empresa júnior?', 'Porque você paga pelo projeto, não pela margem de uma agência: somos uma associação sem fins lucrativos, então o preço é acessível. Ao mesmo tempo, trabalhamos com padrão de mercado — código versionado, revisão em pares e gestão de projeto — e cada entrega é portfólio de quem fez, então acompanhamos de perto, do kickoff ao pós-entrega.'],
    ['Como funciona o começo?', 'A primeira conversa é gratuita. Nela, a gente entende sua ideia e seu objetivo e, a partir daí, monta uma proposta com escopo, prazo e investimento por escrito — antes de qualquer linha de código. Você só decide seguir depois de ver a proposta.'],
    ['Quanto custa um projeto?', 'Depende do escopo: cada projeto é desenhado sob medida, então o investimento é definido na proposta, por escrito, antes do desenvolvimento começar. Sem surpresa no caminho — e a primeira conversa, pra entender se faz sentido, é gratuita.'],
    ['Preciso já ter tudo definido pra procurar vocês?', 'Não. Muita gente chega só com a ideia ou com o problema. Na conversa inicial a gente ajuda a transformar isso em escopo: o que entra na primeira versão, o que pode esperar e qual o caminho mais simples pra tirar do papel.'],
    ['Vocês atendem só em Campina Grande?', 'Somos de Campina Grande, PB, e atendemos de perto quem é da região — mas o trabalho é digital, então conversamos com projetos de outros lugares também. Chama a gente e conta sua ideia.'],
    ['E depois que o projeto é entregue?', 'A gente publica, treina sua equipe pra usar a solução e acompanha o pós-entrega. Os detalhes de suporte ficam definidos na proposta do seu projeto, por escrito, antes de começar.']
  ];

  return { WORDS, SERVICES, CASES, FAQ };
})();
