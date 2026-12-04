// Copy for the light home page ("day"), whose story is professional first:
// the job now, where I learned to ship, my own company, client work, then side
// projects and the education under all of it.
import type { Lang } from '../i18n/ui';
import { medalvoNumbers as N, fmt } from './medalvo';

export const day = {
  en: {
    nav: { hexagon: 'Hexagon', journey: 'Journey', work: 'Side projects', education: 'Education' },
    heroCta: 'See the work',
    impact: [
      { value: fmt(N.questoes, 'en'), label: 'questions in MedAlvo, the prep company I run', detail: 'Profitable · web, iPhone, Android, Claude and ChatGPT' },
      { value: '−95%', label: 'manual review of court notices at NG.CASH', detail: 'Production AI in a fintech, 2026' },
      { value: '11 wk', label: 'from first meeting to Império’s crews using the system', detail: 'Client work through Ápice, 2026' },
      { value: '1st', label: 'overall, gold medal', detail: 'Iberoamerican Physics Olympiad 2020' },
    ],
    hexagon: {
      kicker: 'Now · Hexagon',
      title: 'An AI agent for <span class="serif">every person on a team</span>',
      lead: 'Founding engineer at Hexagon, in San Francisco. Milo gives every person on a team their own agent, on its own machine, working where the team already talks.',
      link: { label: 'joinhexagon.com/milo', href: 'https://joinhexagon.com/milo' },
      howHead: 'How I work',
    },
    journey: {
      kicker: 'Before Hexagon',
      title: 'Where I learned <span class="serif">to ship</span>',
      lead: 'A fintech where a wrong answer costs money, a lender in Belgium, LinkedIn in New York, and three banks before that.',
    },
    roles: {
      'NG.CASH': { big: '−95%', label: 'manual review of court notices', chips: ['0 leaks in 34 attacks', 'debt agent 19% faster', 'payroll rebuilt'], line: 'Production AI in a fintech, where a wrong answer costs money.' },
      Credix: { big: 'Live', label: 'credit decisions for B2B buyers', chips: ['late-payment risk', 'fraud flags', 'seller pricing'], line: 'The models became the lender’s automated decision engine.' },
      LinkedIn: { big: 'Ask', label: 'the CRM, get the forecast', chips: ['Salesforce data', 'US & Canada sales'], line: 'An LLM chatbot that replaced analyst-made revenue forecasts.' },
    },
    earlierHead: 'Before that',
    leadHead: 'Leading',
    video: 'Watch the 2024 fair',
    feynman: 'Iniciativa Feynman · co-founder: 0 → 81 volunteers in six months, 350+ public-school students taught during COVID.',
    fair: {
      kicker: 'President, ITA Jobs Commission · 2023–24',
      title: 'Brazil’s largest career fair outside a state capital',
      body: 'I led the student commission that brings the companies hiring ITA engineers to campus.',
      stats: [
        { value: '1,800+', label: 'students at the fair' },
        { value: '40+', label: 'companies on campus' },
        { value: 'R$ 1M', label: 'annual budget managed' },
        { value: '45', label: 'people in 5 directorates' },
      ],
      photoAlt: 'The ITA career fair',
    },
    cos: {
      kicker: 'Personal · AI chief of staff',
      title: 'An assistant that <span class="serif">runs my day</span>',
      lead: 'It reads everything that reaches me, does the work, and only asks for my yes. It gets better every time I correct it.',
    },
    work: {
      kicker: 'Side projects',
      title: 'Built on <span class="serif">nights and weekends</span>',
      lead: 'A startup that got as far as a Y Combinator interview, a flight finder that beats normal fares, and tools people install.',
    },
    chief: {
      kind: 'Personal tool',
      name: 'AI chief of staff',
      blurb: 'It reads my WhatsApp, Slack, e-mail, meetings and GitHub, works out what needs me, and has the answer, the e-mail or a whole working session ready. I only approve, from my phone.',
    },
    flights: {
      kind: 'Side project',
      name: 'Flight Price Finder',
      blurb: 'Finds hidden-city fares: a ticket to a city further on that changes planes where you actually want to land. In a live search, Salvador to São Paulo came out R$ 258 under any normal ticket.',
      cta: 'Try the demo',
    },
    education: {
      kicker: 'Education & olympiads',
      title: 'Where it <span class="serif">started</span>',
      lead: 'Aerospace engineering at ITA, and four years of olympiads before it.',
    },
  },
  pt: {
    nav: { hexagon: 'Hexagon', journey: 'Trajetória', work: 'Projetos', education: 'Formação' },
    heroCta: 'Ver o trabalho',
    impact: [
      { value: fmt(N.questoes, 'pt'), label: 'questões no MedAlvo, a empresa de preparação que eu dirijo', detail: 'Lucrativa · web, iPhone, Android, Claude e ChatGPT' },
      { value: '−95%', label: 'de revisão manual de intimações na NG.CASH', detail: 'IA em produção numa fintech, 2026' },
      { value: '11 sem', label: 'da primeira reunião às equipes da Império usando o sistema', detail: 'Projeto para cliente pela Ápice, 2026' },
      { value: '1º', label: 'lugar geral, ouro', detail: 'Olimpíada Iberoamericana de Física 2020' },
    ],
    hexagon: {
      kicker: 'Hoje · Hexagon',
      title: 'Um agente de IA para <span class="serif">cada pessoa do time</span>',
      lead: 'Founding engineer na Hexagon, em San Francisco. O Milo dá a cada pessoa do time o seu próprio agente, numa máquina só dele, trabalhando onde o time já conversa.',
      link: { label: 'joinhexagon.com/milo', href: 'https://joinhexagon.com/milo' },
      howHead: 'Como trabalho',
    },
    journey: {
      kicker: 'Antes da Hexagon',
      title: 'Onde aprendi <span class="serif">a entregar</span>',
      lead: 'Uma fintech onde resposta errada custa dinheiro, uma fintech de crédito na Bélgica, o LinkedIn em Nova York e três bancos antes disso.',
    },
    roles: {
      'NG.CASH': { big: '−95%', label: 'de revisão manual de intimações', chips: ['0 vazamentos em 34 ataques', 'agente de dívidas 19% mais rápido', 'folha de pagamento refeita'], line: 'IA em produção numa fintech, onde resposta errada custa dinheiro.' },
      Credix: { big: 'Ao vivo', label: 'decisões de crédito para compradores B2B', chips: ['risco de atraso', 'alerta de fraude', 'preço do vendedor'], line: 'Os modelos viraram o motor automático de decisão da credora.' },
      LinkedIn: { big: 'Pergunte', label: 'ao CRM, receba a previsão', chips: ['dados do Salesforce', 'vendas EUA e Canadá'], line: 'Um chatbot com LLM que substituiu previsões de receita feitas por analistas.' },
    },
    earlierHead: 'Antes disso',
    leadHead: 'Liderando',
    video: 'Ver o vídeo da feira de 2024',
    feynman: 'Iniciativa Feynman · cofundador: de 0 a 81 voluntários em seis meses, 350+ alunos de escola pública atendidos na pandemia.',
    fair: {
      kicker: 'Presidente da Comissão de Estágios e Empregos do ITA · 2023–24',
      title: 'A maior feira de carreiras do interior do Brasil',
      body: 'Liderei a comissão de alunos que traz para o campus as empresas que contratam engenheiros do ITA.',
      stats: [
        { value: '1.800+', label: 'alunos na feira' },
        { value: '40+', label: 'empresas no campus' },
        { value: 'R$ 1 mi', label: 'de orçamento anual' },
        { value: '45', label: 'pessoas em 5 diretorias' },
      ],
      photoAlt: 'A feira de carreiras do ITA',
    },
    cos: {
      kicker: 'Pessoal · chief of staff de IA',
      title: 'Um assistente que <span class="serif">cuida do meu dia</span>',
      lead: 'Ele lê tudo o que chega para mim, faz o trabalho e só pede o meu ok. Fica melhor a cada correção.',
    },
    work: {
      kicker: 'Projetos paralelos',
      title: 'Feitos em <span class="serif">noites e fins de semana</span>',
      lead: 'Uma startup que chegou à entrevista da Y Combinator, um buscador de passagens que bate a tarifa normal e ferramentas que o pessoal instala.',
    },
    chief: {
      kind: 'Ferramenta pessoal',
      name: 'Chief of staff de IA',
      blurb: 'Ele lê meu WhatsApp, Slack, e-mail, reuniões e GitHub, descobre o que depende de mim e deixa pronta a resposta, o e-mail ou uma sessão de trabalho inteira. Eu só aprovo, pelo celular.',
    },
    flights: {
      kind: 'Projeto paralelo',
      name: 'Flight Price Finder',
      blurb: 'Acha passagens hidden-city: um bilhete para uma cidade mais adiante que faz conexão onde você quer descer. Numa busca ao vivo, Salvador para São Paulo saiu R$ 258 abaixo de qualquer passagem normal.',
      cta: 'Testar a demo',
    },
    education: {
      kicker: 'Formação e olimpíadas',
      title: 'Onde tudo <span class="serif">começou</span>',
      lead: 'Engenharia aeroespacial no ITA e, antes, quatro anos de olimpíadas.',
    },
  },
} satisfies Record<Lang, unknown>;
