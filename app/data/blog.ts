export interface BlogSection {
  heading?: string;
  text: string;
  links?: { label: string; href: string }[];
  items?: { label: string; text: string }[];
  image?: { src: string; alt: string; caption?: string; width?: number; height?: number };
  inlineLinks?: { text: string; href: string }[];
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  cover?: string;
  content?: BlogSection[];
}

export const CATEGORIES = ["Projetos", "Dicas"];

export const CATEGORY_COLORS: Record<string, string> = {
  "Projetos": "#92400e",
  "Dicas":    "#374151",
};

export const CATEGORY_BG: Record<string, string> = {
  "Projetos": "linear-gradient(135deg, #78350f 0%, #92400e 100%)",
  "Dicas":    "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
};

export const posts: BlogPost[] = [
  {
    slug: "pisos-vinilicos-da-preparacao-a-colagem-eficiente",
    category: "Dicas",
    title: "Pisos vinílicos: da preparação à colagem eficiente",
    excerpt:
      "O preparo da base, o controle da umidade e o tempo disponível para posicionar as peças podem determinar o sucesso da instalação de um piso vinílico. Entenda os cuidados essenciais e conheça as soluções da Hídrico Química para cada fase do processo.",
    date: "08 Dez 2026",
    readTime: "5 min",
    cover: "/assets/CAPA BLOG/hidrico_capa-de-blog_pisos-vinilicos.webp",
    content: [
      {
        text: "Uma instalação de piso vinílico exige mais atenção ao acabamento. O preparo da base, o controle da umidade e o tempo disponível para posicionar as peças podem determinar o sucesso do trabalho. Mas como organizar essas etapas para evitar atrasos e retrabalhos? Entenda os cuidados essenciais e conheça as soluções da Hídrico Química para cada fase do processo.",
      },
      {
        heading: "O que pode comprometer a instalação de um piso vinílico?",
        text: "Embora sejam utilizados em diferentes ambientes residenciais e comerciais, os pisos vinílicos exigem cuidados específicos durante o assentamento. Irregularidades no contrapiso, excesso de umidade e falhas na aplicação do adesivo podem provocar bolhas, descolamentos e alterações no acabamento.",
      },
      {
        text: "O planejamento também merece atenção. Espalhar o produto em áreas muito grandes ou ultrapassar o período recomendado para posicionar as peças pode prejudicar a fixação e gerar retrabalhos.",
      },
      {
        text: "Por isso, avaliar a base e organizar a execução são medidas fundamentais para evitar problemas que nem sempre aparecem imediatamente.",
      },
      {
        heading: "A preparação da base é o primeiro passo",
        text: "Um contrapiso aparentemente pronto pode esconder fatores capazes de comprometer o resultado. Poeira, gordura, partes soltas e desníveis dificultam a aderência, tornando necessária uma avaliação antes do assentamento.",
      },
      {
        text: "Para essa etapa, a Hídrico Química oferece o FabPrimer 3K, primer monocomponente que auxilia na preparação da base e favorece a aderência dos materiais aplicados posteriormente.",
        inlineLinks: [
          { text: "FabPrimer 3K", href: "/produtos/fabprimer-3k" },
        ],
      },
      {
        text: "Em reformas, o desafio pode ser maior, especialmente quando o novo revestimento será instalado sobre pisos existentes. Nessas situações, tanto o FabGrip 3K quanto o FabGrip 3K Lixa Química atuam como promotores de aderência e ancoragem em bases lisas ou pouco absorventes, como cerâmicas. Ambos são monocomponentes e prontos para uso, oferecendo praticidade na preparação para as etapas seguintes.",
        inlineLinks: [
          { text: "FabGrip 3K", href: "/produtos/fabgrip-3k" },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabprimer-3k.webp",
          alt: "FabPrimer 3K, primer monocomponente da Hídrico Química para preparação da base",
        },
      },
      {
        heading: "Umidade: o problema que pode aparecer depois",
        text: "Nem sempre os riscos estão visíveis. Um contrapiso pode parecer seco e ainda apresentar umidade capaz de prejudicar os materiais aplicados sobre ele.",
      },
      {
        text: "A situação exige atenção especial em áreas térreas e locais sujeitos à umidade ascendente, já que os efeitos podem surgir apenas depois da conclusão da obra.",
      },
      {
        text: "O FabBlock 793, produto bicomponente à base de resina epóxi, foi desenvolvido para atuar como barreira contra a umidade em bases cimentícias, auxiliando na proteção de revestimentos sensíveis, como os vinílicos.",
        inlineLinks: [
          { text: "FabBlock 793", href: "/produtos/fabblock-793" },
        ],
      },
      {
        text: "Após sua cura completa, a Hídrico orienta a utilização do FabGrip 3K para promover a ancoragem necessária à sequência do sistema. Esse cuidado preventivo ajuda a reduzir o risco de intervenções futuras e torna o processo mais confiável.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabblock-793.webp",
          alt: "FabBlock 793, barreira de umidade epóxi bicomponente da Hídrico Química",
        },
      },
      {
        heading: "Tempo em aberto: como ele influencia a colagem?",
        text: "Na hora da colagem, o tempo disponível para posicionar o revestimento, conhecido como tempo em aberto, merece atenção especial. Esse intervalo deve ser respeitado para que o adesivo mantenha as condições adequadas de fixação.",
      },
      {
        text: "Quando o profissional trabalha além do período recomendado, pode comprometer o resultado. Por outro lado, planejar a distribuição das peças e dividir o ambiente em áreas menores ajuda a aproveitar melhor o produto.",
      },
      {
        text: "A Hídrico Química oferece duas alternativas para essa fase, com características distintas. O FabVinil 501 é um adesivo acrílico monocomponente que permite a aplicação imediata do piso, sem necessidade de aguardar a formação de tack. Seu tempo em aberto varia de 5 a 25 minutos, conforme as condições climáticas, sendo recomendado trabalhar em áreas que possam ser concluídas em aproximadamente 10 a 15 minutos.",
        inlineLinks: [
          { text: "FabVinil 501", href: "/produtos/fabvinil-501" },
        ],
      },
      {
        text: "Já o FabVinil 610, adesivo acrílico com tack permanente, apresenta tempo em aberto de até 45 minutos, proporcionando uma janela maior para o posicionamento das peças. Ambos são prontos para uso e desenvolvidos para oferecer aderência e estabilidade. A escolha deve considerar o tipo de revestimento, as características do ambiente e as orientações técnicas de cada produto.",
        inlineLinks: [
          { text: "FabVinil 610", href: "/produtos/fabvinil-610" },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabvinil-501-610.webp",
          alt: "FabVinil 501 e FabVinil 610, adesivos acrílicos da Hídrico Química para pisos vinílicos",
        },
      },
      {
        heading: "Como evitar atrasos e retrabalhos?",
        text: "Ganhar produtividade não significa acelerar todas as etapas. Muitas vezes, o segredo está em preparar o serviço para que a execução aconteça sem interrupções desnecessárias.",
      },
      {
        text: "Antes de iniciar a colagem, é importante conferir o nivelamento, planejar a disposição das peças e deixar os materiais e equipamentos organizados. A temperatura do ambiente e a aclimatação do piso também precisam ser consideradas, assim como o uso das ferramentas recomendadas pelo fabricante.",
      },
      {
        text: "Outro cuidado essencial é respeitar os períodos de secagem e liberação para tráfego. Antecipar etapas sem considerar essas orientações pode comprometer o resultado e gerar a necessidade de correções.",
      },
      {
        heading: "Eficiência em todas as etapas da instalação",
        text: "O bom desempenho de um piso vinílico depende de um conjunto de cuidados que começa na avaliação do contrapiso e termina na fixação do revestimento.",
      },
      {
        text: "Com produtos para preparação, proteção contra umidade e fixação, a Linha para Vinílicos da Hídrico Química reúne soluções que atendem a diferentes necessidades dos profissionais, favorecendo uma execução mais organizada e segura.",
        inlineLinks: [
          { text: "Linha para Vinílicos", href: "https://www.hidricoquimica.com.br/produtos" },
        ],
      },
      {
        text: "A Hídrico Química auxilia profissionais a realizar instalações com mais segurança, praticidade e eficiência. Confira outros conteúdos do nosso blog e fique por dentro de dicas, orientações técnicas e soluções para diferentes etapas da obra.",
        inlineLinks: [
          { text: "nosso blog", href: "/blog" },
        ],
      },
    ],
  },
  {
    slug: "como-umidade-influencia-comportamento-da-madeira",
    category: "Dicas",
    title: "Como a umidade influencia o comportamento da madeira",
    excerpt:
      "A madeira é um material natural que responde às condições do ambiente, principalmente às variações de umidade. Entenda como isso pode interferir no sistema e conheça o FabFlex 3000, novo impermeabilizante da Hídrico Química.",
    date: "30 Set 2026",
    readTime: "6 min",
    cover: "/assets/CAPA BLOG/hidrico_capa-de-blog_piso-estragado.webp",
    content: [
      {
        text: "A madeira é um material natural que responde às condições do ambiente, principalmente às variações de umidade. Entender esse comportamento é essencial para evitar problemas e garantir instalações mais estáveis e duradouras. Continue a leitura e descubra como a umidade pode interferir na madeira e quais cuidados ajudam a preservar o desempenho do sistema.",
      },
      {
        heading: "O comportamento natural da madeira",
        text: "A madeira é um material que possui a capacidade de absorver e liberar umidade conforme as condições do ambiente. Esse processo acontece naturalmente ao longo de toda a vida útil e influencia diretamente suas dimensões e estabilidade.",
      },
      {
        text: "Quando a umidade do ambiente aumenta, a madeira tende a absorver a água presente no ar e expandir. Já em períodos mais secos, ocorre o processo inverso: a perda de umidade faz com que ela retraia. Essas movimentações são esperadas e fazem parte das características naturais do material.",
      },
      {
        text: "Por isso, conhecer o seu comportamento é fundamental para planejar corretamente sua aplicação e considerar as condições às quais o revestimento estará exposto.",
      },
      {
        heading: "Como a umidade pode afetar a instalação",
        text: "Embora a movimentação da madeira seja natural, níveis inadequados de umidade podem interferir no resultado.",
      },
      {
        text: "Quando o revestimento é aplicado sobre uma base que ainda apresenta umidade residual ou não recebeu a preparação necessária, a água pode migrar para o sistema e provocar alterações dimensionais. Entre as possíveis consequências estão frestas, estufamentos, empenamentos, perda de aderência e descolamentos.",
      },
      {
        text: "Nem sempre esses problemas aparecem logo após a execução. Algumas manifestações podem surgir semanas ou meses depois, dificultando a identificação da causa e aumentando a necessidade de intervenções.",
      },
      {
        text: "Assim, as condições do local devem ser avaliadas antes do início do trabalho, considerando não apenas a madeira, mas também a superfície que receberá o revestimento.",
      },
      {
        heading: "A umidade nem sempre é visível",
        text: "Um dos desafios relacionados à umidade em obras é justamente a dificuldade de identificá-la visualmente.",
      },
      {
        text: "Um contrapiso pode aparentar estar seco e, ainda assim, apresentar umidade residual capaz de comprometer materiais aplicados posteriormente. A situação merece atenção especial em obras novas, ambientes térreos e locais sujeitos à umidade ascendente.",
      },
      {
        text: "Nesses casos, a avaliação técnica da superfície é uma etapa importante para identificar possíveis riscos antes da instalação. Esse cuidado também ajuda a definir quais procedimentos e materiais são mais adequados para cada situação, evitando que uma condição pouco perceptível comprometa todo o resultado.",
      },
      {
        heading: "Preparar a base é parte do processo",
        text: "A qualidade de uma instalação não depende apenas do revestimento escolhido. A condição da base também exerce papel importante.",
      },
      {
        text: "Limpeza, regularização e verificação da superfície são etapas que contribuem para uma boa aderência e para o funcionamento adequado do sistema. Quando há presença ou possibilidade de umidade, podem ser necessários produtos específicos para preparar e proteger a área antes da aplicação do revestimento.",
      },
      {
        text: "É nesse momento que a especificação técnica ganha importância. Em vez de adotar uma solução única para diferentes situações, é preciso considerar as características da obra, o tipo de superfície e a exposição à água e à umidade.",
      },
      {
        heading: "FabFlex 3000: uma nova alternativa para impermeabilização",
        text: "Para ampliar as possibilidades de proteção contra a umidade, a Hídrico Química apresenta o FabFlex 3000, novo integrante da Linha FabFlex.",
        inlineLinks: [
          { text: "Linha FabFlex", href: "https://www.hidricoquimica.com.br/produtos" },
        ],
      },
      {
        text: "O lançamento é um impermeabilizante de poliuretano bicomponente e isento de solventes, que forma uma membrana monolítica e flexível, com alta aderência e aplicação a frio.",
      },
      {
        text: "Sua formulação foi desenvolvida para acompanhar as características das superfícies, proporcionando uma camada contínua de proteção. O produto também apresenta excelente durabilidade, resistência aos raios UV e dispensa proteção mecânica.",
      },
      {
        text: "O FabFlex 3000 pode ser utilizado em diferentes aplicações, como áreas frias, cozinhas, banheiros, varandas, áreas de serviço, piscinas, reservatórios de água e calhas de concreto.",
      },
      {
        text: "Com a novidade, a Linha FabFlex passa a oferecer mais uma opção para profissionais que buscam alternativas de impermeabilização de acordo com as necessidades de cada projeto.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_fab-flez-3000.webp",
          alt: "FabFlex 3000, impermeabilizante de poliuretano bicomponente da Hídrico Química",
        },
      },
      {
        heading: "Outras opções da linha FabFlex",
        text: "O FabFlex 3000 chega para complementar um portfólio que já conta com produtos destinados a diferentes etapas e condições de aplicação.",
      },
      {
        text: "Entre eles está o FabFlex Primer Epóxi, indicado para situações que exigem uma barreira contra a umidade antes da instalação de revestimentos. O FabFlex 700 e o FabFlex Safe Deck também fazem parte da linha e atendem a outras necessidades de proteção e preparação.",
      },
      {
        text: "A escolha entre as alternativas deve levar em conta as características da obra, as condições da superfície e o resultado esperado. A orientação técnica da nossa equipe contribui para definir o produto mais adequado para cada cenário.",
        inlineLinks: [
          { text: "orientação técnica", href: "https://www.hidricoquimica.com.br/manuais" },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/fabflex e fabfix.webp",
          alt: "Linha FabFlex e FabFix da Hídrico Química",
        },
      },
      {
        heading: "Prevenção faz parte de uma boa obra",
        text: "Problemas relacionados à umidade podem representar custos adicionais quando só são identificados depois da instalação. Por isso, antecipar possíveis condições adversas é uma maneira de reduzir intervenções futuras.",
      },
      {
        text: "Avaliar a superfície, verificar os níveis de umidade e especificar materiais compatíveis com cada aplicação são medidas que ajudam a preservar a integridade do sistema.",
      },
      {
        text: "Mais do que uma etapa preparatória, esse cuidado faz parte de uma visão completa da obra, na qual cada componente precisa trabalhar de forma adequada com os demais.",
      },
      {
        heading: "Um bom resultado começa antes da instalação",
        text: "A relação entre umidade e madeira faz parte das características naturais do material. O desafio está em compreender essa dinâmica e considerar seus efeitos desde o planejamento até a execução.",
      },
      {
        text: "Quando a base é corretamente avaliada e as soluções são escolhidas de acordo com as condições do projeto, é possível reduzir riscos e contribuir para uma instalação mais consistente.",
      },
      {
        text: "Com o lançamento do FabFlex 3000, a Hídrico Química amplia sua linha de impermeabilizantes e oferece uma nova alternativa para diferentes aplicações na construção civil. Afinal, uma boa proteção começa na base.",
      },
      {
        heading: "Saiba mais",
        text: "Conheça o FabFlex 3000 e outras soluções da linha FabFlex:",
        links: [
          {
            label: "FabFlex 3000",
            href: "/produtos/fabflex-3000-impermeabilizante-flexivel",
          },
          {
            label: "FabFlex Primer Epóxi",
            href: "/produtos/fabflex-impermeabilizante-de-contrapiso-primer-epoxi",
          },
          {
            label: "FabFlex Safe Deck",
            href: "/produtos/fabflex-impermeabilizante-para-madeira-safe-deck",
          },
          {
            label: "O impacto do contrapiso no desempenho do piso",
            href: "/blog/impacto-do-contrapiso-no-desempenho-do-piso",
          },
        ],
      },
    ],
  },
  {
    slug: "impacto-do-contrapiso-no-desempenho-do-piso",
    category: "Dicas",
    title: "O impacto do contrapiso no desempenho do piso",
    excerpt:
      "Muitos problemas em pisos não surgem por causa do revestimento, mas das condições do contrapiso. Embora fique escondida após a instalação, essa camada é fundamental para garantir estabilidade, aderência e durabilidade ao sistema.",
    date: "02 Set 2026",
    readTime: "6 min",
    cover: "/assets/CAPA BLOG/fabflex e fabfix.webp",
    content: [
      {
        text: "Muitos problemas em pisos não surgem por causa do revestimento, mas das condições do contrapiso. Embora fique escondida após a instalação, essa camada é fundamental para garantir estabilidade, aderência e durabilidade ao sistema. Continue a leitura e entenda como uma preparação adequada contribui para um resultado mais eficiente.",
      },
      {
        heading: "O papel do contrapiso no resultado",
        text: "O contrapiso regulariza a superfície, corrige desníveis e cria as condições necessárias para a instalação do revestimento. Quando apresenta fissuras, baixa resistência ou excesso de umidade, compromete a aderência e aumenta o risco de falhas ao longo do tempo.",
      },
      {
        heading: "Problemas que podem surgir quando a base não está preparada",
        text: "Grande parte das patologias observadas em pisos está relacionada às condições da base. Entre os problemas mais comuns estão: perda de aderência entre contrapiso e revestimento, descolamento de peças, aparecimento de fissuras, bolhas provocadas pela umidade, desgaste precoce e necessidade de manutenção antes do esperado.",
      },
      {
        text: "Além de gerar custos extras e atrasos na obra, esses problemas costumam ter origem em falhas na preparação do contrapiso. Por isso, investir nessa etapa é uma forma de prevenir retrabalhos e aumentar a durabilidade da instalação.",
      },
      {
        heading: "Mais resistência com o FabFix",
        text: "Durante a execução, o uso de aditivos específicos contribui para melhorar a resistência e a uniformidade do contrapiso. O FabFix foi desenvolvido para essa finalidade, favorecendo uma base mais resistente, melhor aderência ao revestimento e maior consistência na aplicação.",
        inlineLinks: [
          { text: "O FabFix", href: "https://www.hidricoquimica.com.br/produtos/fabfix-aditivo-para-contrapiso-cimenticio" },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/fabfix 500 resina multifuncional.webp",
          alt: "FabFix 500, resina multifuncional da Hídrico Química",
        },
      },
      {
        heading: "O controle da umidade faz toda a diferença",
        text: "Mesmo um contrapiso resistente pode apresentar problemas quando não recebe proteção contra a umidade ascendente. O FabFlex 700 atua nessa etapa, contribuindo para impermeabilizar o contrapiso antes da instalação do revestimento e reduzir riscos como bolhas, desplacamentos e perda de aderência.",
        inlineLinks: [
          { text: "O FabFlex 700", href: "https://www.hidricoquimica.com.br/produtos/fabflex-impermeabilizante-de-contrapiso" },
        ],
      },
      {
        text: "Essa etapa preventiva minimiza riscos futuros e aumenta a confiabilidade do processo.",
        image: {
          src: "/assets/BLOG IMAGENS/fabflex 700 impermeabilizante.webp",
          alt: "FabFlex 700, impermeabilizante de contrapiso da Hídrico Química",
        },
      },
      {
        heading: "Preparação adequada melhora a aderência",
        text: "A preparação do contrapiso também influencia a aderência entre as camadas. O FabFlex Primer Epóxi auxilia nessa etapa ao bloquear a umidade, oferecer alta resistência química e proporcionar excelente aderência em diferentes substratos.",
        inlineLinks: [
          { text: "O FabFlex Primer Epóxi", href: "https://www.hidricoquimica.com.br/produtos/fabflex-impermeabilizante-de-contrapiso-primer-epoxi" },
        ],
      },
      {
        text: "Com isso, cria uma base mais segura e adequada para receber o sistema, aumentando a estabilidade do conjunto.",
        image: {
          src: "/assets/BLOG IMAGENS/fabflex primer epoxi.webp",
          alt: "FabFlex Primer Epóxi da Hídrico Química",
        },
      },
      {
        heading: "A análise do contrapiso reduz riscos futuros",
        text: "Antes de iniciar qualquer aplicação, é fundamental analisar as condições do contrapiso e identificar possíveis necessidades de correção. Aspectos como nível de umidade, resistência mecânica, limpeza e regularidade da superfície devem ser considerados para garantir que o revestimento seja instalado em condições adequadas.",
      },
      {
        text: "Essa avaliação permite escolher as soluções mais indicadas para cada situação, evitando que pequenos problemas na preparação comprometam etapas posteriores da obra. Um planejamento cuidadoso nessa fase contribui para maior segurança durante a aplicação e ajuda a alcançar resultados mais consistentes.",
      },
      {
        heading: "Um bom resultado começa antes da instalação",
        text: "Um contrapiso bem executado é o ponto de partida para uma instalação mais segura e durável. Quando é preparado corretamente, reduzem-se as chances de falhas, retrabalhos e manutenções precoces.",
      },
      {
        text: "Soluções como o FabFix, o FabFlex Primer Epóxi e o FabFlex 700 auxiliam diferentes etapas desse processo, contribuindo para uma preparação técnica mais completa e maior segurança durante a instalação.",
      },
      {
        text: "Quando cada fase da obra recebe a atenção necessária, o resultado aparece não apenas na qualidade, mas também na durabilidade e no desempenho do piso ao longo dos anos. Por isso, considerar o contrapiso como uma etapa estratégica da obra é fundamental para garantir mais segurança, eficiência e qualidade em todo o processo de instalação.",
      },
      {
        text: "Conheça as soluções da Hídrico Química e descubra como preparar sua obra com mais eficiência. Aqui no blog, você pode conferir outros conteúdos sobre aplicação, preparação e soluções técnicas para auxiliar suas decisões em diferentes etapas do projeto.",
        inlineLinks: [
          { text: "blog", href: "https://www.hidricoquimica.com.br/blog" },
        ],
      },
      {
        heading: "Saiba mais",
        text: "Confira outros conteúdos que podem apoiar suas decisões em diferentes etapas do projeto:",
        links: [
          {
            label: "Como escolher a solução certa para cada etapa da obra",
            href: "/blog/como-escolher-solucao-certa-para-cada-etapa-da-obra",
          },
          {
            label: "Salão Nobre do Palácio Iguaçu: uma restauração que começa nos detalhes",
            href: "/blog/restauracao-salao-nobre-palacio-iguacu",
          },
          {
            label: "Instalação sem retrabalho: erros que você precisa evitar",
            href: "/blog/instalacao-sem-retrabalho-erros-comuns",
          },
        ],
      },
    ],
  },
  {
    slug: "como-escolher-solucao-certa-para-cada-etapa-da-obra",
    category: "Dicas",
    title: "Como escolher a solução certa para cada etapa da obra",
    excerpt: "Da preparação da base à proteção contra umidade, da colagem dos materiais ao acabamento, a Hídrico Química desenvolve soluções para ajudar profissionais a escolher os produtos certos, com mais segurança, desempenho e durabilidade.",
    date: "02 Jul 2026",
    readTime: "7 min",
    cover: "/assets/CAPA BLOG/hidrico_capa-de-blog_solucao-certa.webp",
    content: [
      {
        text: "Em muitos projetos, a atenção costuma estar concentrada no acabamento. Afinal, é ele que aparece primeiro quando o resultado é entregue. Mas, na prática, a qualidade do resultado começa muito antes.",
        heading: "Por que pensar a obra como um sistema completo?",
      },
      {
        text: "Problemas como descolamento, falhas de aderência, umidade, instabilidade da base e acabamento irregular podem ter origem em etapas anteriores da aplicação. Muitas vezes, o problema aparece no final, mas começou lá no início: na preparação da superfície, na escolha inadequada do produto ou na falta de proteção correta para o sistema.",
      },
      {
        text: "Cada fase tem uma função importante. A base precisa estar preparada; a umidade, controlada; a colagem, oferecer segurança; a fixação, acompanhar o uso e o acabamento, valorizar a entrega.",
      },
      {
        text: "Nesse processo, as linhas da Hídrico Química trabalham de forma integrada para apoiar o profissional em diferentes desafios da obra. Além das soluções para cada etapa da aplicação, a empresa oferece suporte técnico e capacitação, contribuindo para escolhas mais seguras e resultados mais duráveis.",
      },
      {
        heading: "A base para um resultado mais seguro",
        text: "Toda instalação começa antes do acabamento. E quando a base não está bem-preparada, as etapas seguintes podem ser comprometidas.",
      },
      {
        text: "O FabFix foi desenvolvido para atuar justamente nesse momento: a preparação do contrapiso cimentício. Ele é um aditivo que contribui para melhorar o desempenho da base, favorecendo mais resistência, aderência e estabilidade para receber diferentes sistemas de revestimento.",
      },
      {
        text: "Com o FabFix, a obra começa com uma base mais preparada para sustentar as próximas etapas.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_linha-fab-fix.webp",
          alt: "Linha FabFix da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Proteção contra umidade e mais estabilidade",
        text: "Depois da preparação da base, outro ponto essencial é a proteção. A umidade é um dos fatores que mais podem comprometer o desempenho de um sistema construtivo, especialmente quando não é considerada desde o início.",
      },
      {
        text: "A linha FabFlex reúne soluções voltadas para a preparação e a impermeabilização de bases, contrapisos e superfícies de madeira, contribuindo para mais estabilidade e segurança nas etapas seguintes.",
      },
      {
        text: "Enquanto o FabFlex 700 protege contrapisos sujeitos à umidade ascendente, o FabFlex Primer Epóxi reforça a preparação de bases que exigem mais segurança antes da instalação. Já o FabFlex Safe Deck atua em decks de madeira, ajudando a proteger áreas externas contra umidade e variações do clima.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_linha-fab-flex.webp",
          alt: "Linha FabFlex da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Adesivos para diferentes aplicações",
        text: "Quando chega o momento da colagem e da fixação, uma coisa precisa ficar clara: cola não é tudo igual. Por isso, a linha FabCol reúne produtos desenvolvidos para diferentes necessidades da obra:",
        items: [
          { label: "FabCol PU 606", text: "oferece mais desempenho na colagem de pisos de madeira." },
          { label: "FabCol PU 780 SV", text: "favorece aplicações verticais, como painéis e revestimentos." },
          { label: "FabCol Fusion XT", text: "entrega alta resistência para aplicações estruturais." },
          { label: "FabCol MS H410", text: "auxilia na fixação de brises e forros em madeira." },
          { label: "FabCol PVA Cola Branca", text: "para trabalhos de marcenaria, móveis e materiais porosos." },
          { label: "FabCol Super Rodapé", text: "garante praticidade na fixação de rodapés e guarnições." },
          { label: "FabCol PU Grama Sintética", text: "contribui para instalações de grama sintética com mais estabilidade." },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_linha-fab-col.webp",
          alt: "Linha FabCol de adesivos da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Acabamento e reparo em madeira",
        text: "Depois da preparação, proteção e colagem, o acabamento também merece atenção. Em superfícies de madeira, pequenas imperfeições podem interferir na uniformidade visual do resultado e comprometer a qualidade da entrega.",
      },
      {
        text: "É nesse momento que entra a FabMell P51: massa acrílica desenvolvida para facilitar as correções, os reparos e o lixamento, quando necessário, contribuindo para um acabamento mais homogêneo. Além disso, está disponível em diferentes cores, permitindo melhor integração com as tonalidades da madeira.",
      },
      {
        text: "Mais do que corrigir detalhes, a FabMell P51 ajuda a valorizar a madeira e entregar um aspecto final mais contínuo.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_linha-fab-mel.webp",
          alt: "FabMell P51, massa acrílica para madeira da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Linha para Vinílicos: um sistema específico para pisos vinílicos",
        text: "Além das linhas que atendem diferentes etapas da obra, a Hídrico Química também desenvolveu uma solução específica para o segmento de pisos vinílicos, criada para acompanhar o profissional da preparação à instalação. Por isso, ela reúne quatro produtos que atuam nas principais etapas do processo.",
        items: [
          { label: "FabPrimer 3K", text: "prepara a base." },
          { label: "FabBlock 793", text: "auxilia na proteção contra umidade." },
          { label: "FabGrip 3K", text: "melhora a aderência em aplicações de sobreposição." },
          { label: "FabVinil 501", text: "contribui para a fixação de pisos vinílicos." },
        ],
      },
      {
        text: "Juntos, esses produtos formam um sistema pensado para pisos vinílicos, reunindo preparação, proteção, aderência e fixação em uma única linha.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_linha-vinilico.webp",
          alt: "Linha para Vinílicos da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Portfólio pensado para todas as etapas",
        text: "O diferencial da Hídrico Química está na integração entre as linhas, permitindo que profissionais encontrem soluções para diferentes necessidades da obra em um único portfólio.",
      },
      {
        text: "Da preparação da base ao acabamento, cada linha foi desenvolvida para atender a uma etapa específica, contribuindo para mais eficiência, confiabilidade e qualidade no resultado. Conheça todas elas e descubra qual solução faz mais sentido para a sua obra, revenda ou projeto.",
      },
      {
        text: "Hídrico Química: qualidade que constrói o amanhã.",
      },
    ],
  },
  {
    slug: "restauracao-salao-nobre-palacio-iguacu",
    category: "Projetos",
    title: "Salão Nobre do Palácio Iguaçu: uma restauração que começa nos detalhes",
    excerpt: "Quando um patrimônio histórico precisa ser restaurado, cada escolha ganha um peso diferente. Descubra como as soluções técnicas adotadas foram fundamentais para a revitalização do Salão Nobre do Palácio Iguaçu.",
    date: "02 Jul 2026",
    readTime: "5 min",
    cover: "/assets/CAPA BLOG/hidrico_capa-de-blog_palacio.webp",
    content: [
      {
        text: "Sede oficial do governo do Paraná, o Palácio Iguaçu abriga um dos espaços mais emblemáticos do estado. Em sua revitalização, a seleção dos materiais e dos sistemas de aplicação teve papel importante para conciliar preservação, desempenho e durabilidade. Foi nesse contexto que a Hídrico Química contribuiu com soluções técnicas para a obra.",
      },
      {
        heading: "Quando uma reforma vai além da obra",
        text: "Em fevereiro de 2025, uma forte chuva provocou infiltrações que comprometeram parte do Salão Nobre do Palácio Iguaçu. O que parecia um problema localizado rapidamente se tornou um desafio maior: intervir em um ambiente histórico sem comprometer sua história.",
      },
      {
        text: "Por se tratar de um bem tombado, cada etapa exigia precisão técnica e decisões criteriosas. A intervenção envolveu a substituição do piso de madeira, garantindo a implantação de um novo sistema compatível com as exigências técnicas e institucionais do espaço. O Salão Nobre recebeu o Versailles Cumaru, da Indusparquet, em um processo que demandava máxima estabilidade em cada etapa da instalação.",
      },
      {
        heading: "A importância de soluções confiáveis na obra",
        text: "Em projetos dessa complexidade, a escolha dos materiais vai muito além da estética ou da execução imediata. O desempenho de longo prazo depende diretamente da qualidade dos sistemas utilizados na instalação.",
      },
      {
        text: "É nesse ponto que a Hídrico Química se destaca, oferecendo soluções desenvolvidas para garantir segurança, estabilidade e durabilidade em obras que exigem alta responsabilidade técnica. Com mais de 30 anos de atuação no mercado, a empresa participa de projetos onde precisão e confiabilidade são essenciais para o resultado.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_fabcol.webp",
          alt: "FabCol PU 606, adesivo para pisos de madeira da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Um piso histórico exige mais do que aparência",
        text: "Em pisos de madeira, o desempenho da instalação começa na base e depende diretamente do sistema de fixação utilizado. Em restaurações, essa etapa é ainda mais crítica, já que o objetivo é preservar a história e integridade do espaço.",
      },
      {
        text: "Nesse cenário, a FabCol PU 606, uma das soluções de referência da Hídrico Química, foi a escolhida para garantir segurança, estabilidade e durabilidade na aplicação. O produto foi aplicado na instalação do piso Versailles Cumaru, da Indusparquet, no Salão Nobre do Palácio Iguaçu, sendo essencial para assegurar o desempenho necessário em um ambiente de grande circulação, onde a fixação precisa ser consistente ao longo do tempo.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_piso-pronto.webp",
          alt: "Piso Versailles Cumaru instalado no Salão Nobre do Palácio Iguaçu",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Um projeto que une técnica, história e responsabilidade",
        text: "A Hídrico Química vem construindo sua trajetória em iniciativas onde cada detalhe importa e a qualidade da solução impacta diretamente o resultado. A empresa apoia profissionais na especificação dos materiais mais adequados para cada projeto. Estar presente em uma obra de patrimônio histórico como o Palácio Iguaçu reforça esse posicionamento, em contextos que exigem confiança e responsabilidade.",
      },
      {
        text: "O trabalho reuniu empresas comprometidas com qualidade e precisão técnica, resultando em um espaço renovado que preserva sua relevância histórica e institucional, ao mesmo tempo em que garante desempenho e durabilidade.",
      },
      {
        heading: "Saiba mais",
        text: "Para ver mais detalhes dessa entrega, acesse os conteúdos abaixo:",
        links: [
          { label: "Instagram — publicação 1", href: "https://www.instagram.com/p/DWG-vXdj_BN/" },
          { label: "Instagram — publicação 2", href: "https://www.instagram.com/p/DWrHYX8gZzp/" },
          { label: "Instagram — publicação 3", href: "https://www.instagram.com/p/DYk1nylCmdC/" },
        ],
      },
    ],
  },
  {
    slug: "instalacao-sem-retrabalho-erros-comuns",
    category: "Dicas",
    title: "Instalação sem retrabalho: erros que você precisa evitar",
    excerpt: "Falhas na preparação da base, na escolha dos produtos ou na aplicação podem comprometer o desempenho da instalação e gerar custos extras. Entenda os pontos críticos que merecem atenção para garantir um resultado mais eficiente.",
    date: "02 Jul 2026",
    readTime: "6 min",
    cover: "/assets/CAPA BLOG/hidrico_capa-de-blog_sem-retrabalho.webp",
    content: [
      {
        text: "Em uma obra, uma instalação bem-executada é decisiva para garantir segurança e durabilidade. Mas nem sempre os problemas aparecem no momento da aplicação. Muitas falhas só se tornam visíveis depois, quando o sistema começa a apresentar sinais de instabilidade, perda de aderência, descolamento, umidade ou necessidade de correção.",
      },
      {
        text: "Na prática, grande parte desses problemas poderia ser evitada com atenção às etapas anteriores. Avaliar a base, escolher os produtos corretos, respeitar orientações técnicas e compreender as situações reais da obra são cuidados que fazem a diferença.",
      },
      {
        heading: "Não avaliar as condições da base",
        text: "Um dos erros mais comuns é iniciar a aplicação do produto sem avaliar corretamente as condições da base. Contrapisos irregulares ou úmidos, por exemplo, podem comprometer as etapas seguintes, mesmo quando os materiais utilizados são de qualidade. Quando a base não está preparada, o sistema perde estabilidade e o risco de falhas aumenta. Antes de qualquer aplicação, é importante verificar se a superfície está limpa, regular, resistente e adequada para receber a solução ou o revestimento, reduzindo assim contratempos futuros.",
      },
      {
        heading: "Ignorar a presença de umidade",
        text: "A umidade é um dos fatores que mais comprometem uma instalação, principalmente quando não é considerada desde o início do processo. Em muitos casos, ela não aparece de forma evidente no momento da obra, mas pode interferir no desempenho do sistema ao longo do tempo. Umidade ascendente, umidade residual ou falta de proteção adequada da base podem provocar bolhas, descolamentos, perda de aderência e outros problemas que afetam a durabilidade da instalação. Por isso, uma avaliação precisa e o uso de soluções adequadas como o FabFlex Primer Epóxi, o FabFlex Safe Deck e o FabFlex 700 para proteção são cuidados essenciais para não comprometer o resultado.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_fabflex.webp",
          alt: "Linha FabFlex de impermeabilizantes da Hídrico Química",
          width: 628,
          height: 280,
        },
      },
      {
        heading: "Escolher o produto errado para a aplicação",
        text: "Outro erro recorrente é acreditar que tudo cumpre a mesma função. Na prática, cada superfície, material e condição de uso exige especificações próprias. Um adesivo indicado para piso de madeira pode não ser o mais adequado para uma aplicação vertical. Produtos pensados para rodapés não têm a mesma função de uma cola para grama sintética. Da mesma forma, soluções para preparação de base não substituem impermeabilizantes ou materiais de acabamento. Quando a escolha não considera o tipo de aplicação, o material e as condições da obra, o resultado pode ser comprometido, gerando falhas, retrabalho e desperdício. Também é comum o uso de materiais sem procedência confiável ou sem orientação técnica, o que aumenta ainda mais o risco de desempenho inadequado.",
      },
      {
        heading: "Não seguir as orientações de aplicação",
        text: "A forma de aplicação influencia diretamente no resultado. Proporção de mistura, consumo indicado, tempo de trabalho, preparação da superfície, ferramentas utilizadas e intervalo entre etapas são pontos que precisam ser respeitados. Esse cuidado é ainda mais importante em produtos técnicos, que dependem de uma execução adequada para garantir resistência, aderência e estabilidade. Seguir as recomendações do fabricante é parte essencial da qualidade da instalação. É nesse contexto que a Hídrico Química atua, desenvolvendo soluções específicas para diferentes aplicações e oferecendo suporte técnico para auxiliar profissionais na escolha mais assertiva para cada objetivo.",
      },
      {
        heading: "Acelerar etapas para ganhar tempo",
        text: "Em muitas obras, a tentativa de acelerar o processo faz com que etapas importantes sejam ignoradas. Isso pode acontecer na preparação da base, no controle da umidade, na mistura dos produtos, no tempo de cura ou no intervalo necessário antes da próxima aplicação. Quando um passo não é respeitado, o sistema pode apresentar falhas prematuras ou exigir correções mais complexas. Por isso, respeitar o tempo de cada processo é uma forma de proteger o resultado e evitar custos adicionais.",
      },
      {
        heading: "Tratar o acabamento como uma etapa isolada",
        text: "Quando a preparação, a proteção, a colagem e a fixação não são bem-executadas, o acabamento pode ser diretamente afetado. Pequenas falhas na base ou na escolha dos produtos podem aparecer depois como imperfeições, instabilidade ou perda de qualidade visual. Por isso, a instalação deve ser vista como um sistema, em que cada fase tem uma função e contribui para o desempenho final.",
      },
      {
        heading: "Um bom resultado começa antes da instalação",
        text: "Evitar falhas em uma obra depende de planejamento, atenção às condições do ambiente e escolha correta dos produtos para cada etapa. Mais do que resolver um problema isolado, é importante enxergar o processo como um sistema completo, em que base, proteção, colagem, fixação e acabamento trabalham em conjunto. É nesse ponto que contar com soluções técnicas faz diferença. A Hídrico Química desenvolve linhas voltadas para diferentes momentos da aplicação, contribuindo para mais segurança, eficiência e desempenho do início ao fim do processo. Conheça as soluções da Hídrico Química e descubra como escolher o produto certo para cada etapa da sua obra.",
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_capa-de-blog_todos-os-produtos.webp",
          alt: "Linha completa de produtos FabCol e FabMell da Hídrico Química",
          width: 1376,
          height: 768,
        },
      },
    ],
  },
  {
    slug: "linha-fabcol-solucoes-para-diferentes-colagens",
    category: "Dicas",
    title: "Linha FabCol: soluções para diferentes colagens",
    excerpt: "Nem toda colagem exige o mesmo tipo de adesivo. Conheça a Linha FabCol e veja o que considerar para garantir uma fixação eficiente e duradoura em cada tipo de projeto.",
    date: "23 Out 2026",
    readTime: "7 min",
    cover: "/assets/CAPA BLOG/hidrico_capa-de-blog_linha-fabcol.webp",
    content: [
      {
        text: "Nem toda colagem exige o mesmo tipo de adesivo. As características da superfície, o material utilizado e as condições de aplicação influenciam a escolha do produto e o desempenho da instalação. Mas você sabe o que considerar para garantir uma fixação eficiente e duradoura? Descubra como a Linha FabCol atende às necessidades de cada projeto.",
      },
      {
        heading: "Por que a escolha do adesivo faz tanta diferença?",
        text: "Na construção civil, cada material apresenta propriedades que precisam ser consideradas durante a instalação. Enquanto alguns revestimentos exigem maior elasticidade para acompanhar movimentações, outros demandam resistência mecânica ou sustentação inicial.",
      },
      {
        text: "A utilização de um produto inadequado pode provocar descolamentos, comprometer a estabilidade dos materiais e gerar reparos antes do esperado.",
      },
      {
        text: "Por isso, conhecer as exigências de cada aplicação é fundamental para selecionar uma solução que ofereça o desempenho esperado.",
      },
      {
        heading: "Cada aplicação apresenta necessidades específicas",
        text: "Pisos de madeira, por exemplo, sofrem movimentações naturais relacionadas às variações de temperatura e umidade. Nesses casos, é importante utilizar soluções que considerem esse comportamento para preservar a integridade da instalação.",
      },
      {
        text: "Em aplicações verticais, como a fixação de painéis em paredes, a sustentação inicial é um fator relevante. Já em reformas sobre revestimentos existentes, a baixa porosidade pode dificultar a aderência e exigir produtos específicos. Identificar essas particularidades contribui para uma execução mais segura e reduz o risco de problemas futuros.",
      },
      {
        heading: "Linha FabCol: um leque de opções",
        text: "Para atender a diferentes demandas de colagem, a Hídrico Química desenvolveu a Linha FabCol, que reúne adesivos destinados à instalação de pisos de madeira, revestimentos, acabamentos e outras aplicações.",
      },
      {
        heading: "Colagem de pisos de madeira",
        text: "A instalação de pavimentos de madeira exige produtos capazes de atender às particularidades do material e contribuir para o bom desempenho do sistema. Entre as soluções disponíveis estão:",
        items: [
          { label: "FabCol PU 606", text: "adesivo poliuretânico bicomponente com elevado poder de adesão e cura eficiente." },
          { label: "FabCol PU 604", text: "combina boa aderência e praticidade de aplicação." },
          { label: "FabCol MS H410", text: "proporciona alta elasticidade e absorção de tensões." },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabcol-606-604-h410.webp",
          alt: "FabCol PU 606, FabCol PU 604 e FabCol MS H410, adesivos da Linha FabCol para colagem de pisos de madeira",
        },
      },
      {
        heading: "Superfícies de baixa porosidade e aplicações estruturais",
        text: "Reformas e projetos específicos podem envolver bases pouco absorventes ou situações que demandam maior resistência mecânica. Para esses casos, a Linha FabCol conta com:",
        items: [
          { label: "FabCol PU PP", text: "permite a instalação sobre revestimentos existentes, contribuindo para maior estabilidade da colagem." },
          { label: "FabCol Fusion XT", text: "adesivo estrutural bicomponente com nanotecnologia, desenvolvido para aplicações que exigem elevada resistência à tração e compressão." },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabcol-pu-pp-fusion-xt.webp",
          alt: "FabCol PU PP e FabCol Fusion XT, adesivos da Linha FabCol para superfícies de baixa porosidade e aplicações estruturais",
        },
      },
      {
        heading: "Fixação vertical e acabamentos",
        text: "Painéis, rodapés e elementos de acabamento precisam de produtos adequados às condições de instalação. Para essas aplicações, o portfólio oferece:",
        items: [
          { label: "FabCol PU 780 SV", text: "apresenta alta viscosidade e forte adesão inicial, favorecendo a fixação em superfícies verticais." },
          { label: "FabCol Super Rodapé", text: "proporciona fixação firme e aplicação prática em rodapés, guarnições e outros acabamentos." },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabcol-rodape-780sv.webp",
          alt: "FabCol Super Rodapé e FabCol PU 780 SV, adesivos da Linha FabCol para fixação vertical e acabamentos",
        },
      },
      {
        heading: "Marcenaria e instalação de grama sintética",
        text: "As soluções de colagem também estão presentes em outros segmentos, como o setor moveleiro e a instalação de superfícies esportivas e decorativas.",
        items: [
          { label: "FabCol PVA", text: "desenvolvida para montagem, fabricação e reparos em madeira, oferece boa aderência e acabamento limpo em materiais porosos." },
          { label: "FabCol PU Grama Sintética", text: "proporciona resistência mecânica e estabilidade dimensional para instalações em áreas internas e externas." },
        ],
        image: {
          src: "/assets/BLOG IMAGENS/hidrico_blog_fabcol-pva-grama-sintetica.webp",
          alt: "FabCol PVA e FabCol PU Grama Sintética, adesivos da Linha FabCol para marcenaria e instalação de grama sintética",
        },
      },
      {
        text: "Essa variedade permite que o profissional encontre alternativas compatíveis com diferentes materiais e condições de uso.",
      },
      {
        heading: "Uma boa colagem também depende da preparação",
        text: "Mesmo com o adesivo adequado, as condições da superfície podem interferir no resultado.",
      },
      {
        text: "Bases com poeira, resíduos, irregularidades ou umidade inadequada podem prejudicar a aderência e aumentar o risco de falhas. Antes da aplicação, portanto, é essencial avaliar o substrato e verificar se ele está preparado para receber o produto.",
      },
      {
        text: "Também é importante seguir as orientações técnicas do fabricante, respeitando os procedimentos de aplicação e os períodos de cura.",
      },
      {
        text: "Esses cuidados ajudam a evitar retrabalhos e contribuem para preservar a qualidade da instalação ao longo do tempo.",
      },
      {
        heading: "A solução certa para cada projeto",
        text: "Da instalação de pisos de madeira à fixação de acabamentos, cada projeto apresenta desafios que exigem atenção aos materiais e às técnicas utilizadas.",
      },
      {
        text: "Com um portfólio diversificado, a Linha FabCol da Hídrico Química oferece alternativas para diferentes tipos de colagem, apoiando profissionais da construção civil, da instalação de revestimentos e do setor moveleiro.",
      },
      {
        text: "Conheça a Linha FabCol no site da Hídrico Química e descubra qual solução atende às necessidades do seu projeto.",
        inlineLinks: [
          { text: "Linha FabCol", href: "https://www.hidricoquimica.com.br/produtos" },
        ],
      },
    ],
  },
];

const MONTHS_PT: Record<string, number> = {
  jan: 0, fev: 1, mar: 2, abr: 3, mai: 4, jun: 5,
  jul: 6, ago: 7, set: 8, out: 9, nov: 10, dez: 11,
};

function parsePostDate(date: string): number {
  const [day, month, year] = date.toLowerCase().split(" ");
  return new Date(Number(year), MONTHS_PT[month] ?? 0, Number(day)).getTime();
}

posts.sort((a, b) => parsePostDate(b.date) - parsePostDate(a.date));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
