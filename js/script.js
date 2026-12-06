/* ============================================
   RITA FIUJA – CONSULTORIA EM ENFERMAGEM E SAÚDE
   Ficheiro JavaScript Principal
   
   Este ficheiro contém todas as funcionalidades
   do site usando apenas JavaScript puro (Vanilla JS).
   
   Funcionalidades:
   - Sistema de tradução (i18n) com pt-BR e de-DE
   - Menu responsivo (hambúrguer)
   - Scroll suave
   - Botão voltar ao topo
   - Accordion do FAQ
   - Validação do formulário
   - Efeitos de rolagem (fade-in)
   - Header com sombra ao rolar
   ============================================ */


/* ============================================
   SISTEMA DE TRADUÇÃO (i18n)
   ============================================
   Todas as traduções estão centralizadas neste
   objeto. Para adicionar um novo idioma:
   1. Adicione uma nova chave (ex: "en") com 
      todas as traduções
   2. Adicione o botão correspondente no HTML
   3. Pronto! O sistema traduzirá automaticamente.
*/

const translations = {
    pt: {
        /* --- Meta / SEO --- */
        page_title: "Rita Fiuja – Consultoria em Enfermagem e Saúde",
        meta_description: "Rita Fiuja – Consultoria em Enfermagem e Saúde. Atendimento humanizado para gestantes, recém-nascidos e famílias.",
        meta_og_description: "Atendimento humanizado e personalizado em enfermagem. Cuidados com gestantes, recém-nascidos e famílias.",

        /* --- Menu de Navegação --- */
        nav_home: "Início",
        nav_about: "Sobre",
        nav_services: "Serviços",
        nav_differentials: "Diferenciais",
        nav_testimonials: "Depoimentos",
        nav_contact: "Contato",
        nav_cta: "Agendar Consultoria",

        /* --- Atributos alt de imagens --- */
        logo_alt: "Rita Fiuja – Consultoria em Enfermagem e Saúde",
        hero_img_alt: "Enfermeira Rita Fiuja atendendo com cuidado e humanização",
        sobre_img_alt: "Rita Fiuja – Enfermeira consultora",
        dep1_img_alt: "Foto de Camila Souza",
        dep2_img_alt: "Foto de Ana Beatriz",
        dep3_img_alt: "Foto de Juliana Martins",

        /* --- Atributos aria --- */
        btn_topo_label: "Voltar ao topo",

        /* --- Hero --- */
        hero_title: "Cuidando de quem Cuida",
        hero_subtitle: "Consultoria especializada em enfermagem com atendimento humanizado, personalizado e acolhedor para toda a família.",
        hero_btn_schedule: "Agendar Atendimento",
        hero_btn_services: "Conheça os Serviços",

        /* --- Sobre --- */
        sobre_title: "Sobre Rita Fiuja",
        sobre_text1: "Enfermeira com mais de 15 anos de experiência em saúde materno-infantil, Rita Fiuja dedica sua carreira ao cuidado humanizado de gestantes, recém-nascidos e famílias. Sua missão é proporcionar um acompanhamento acolhedor e profissional em cada fase da jornada da família.",
        sobre_text2: "Formada pela Universidade Federal com especializações em Neonatologia, Saúde da Mulher e Saúde da Família, Rita combina conhecimento técnico com sensibilidade humana para oferecer o melhor atendimento possível.",
        sobre_formacao_title: "Formação e Especializações",
        sobre_form1: "Graduação em Enfermagem",
        sobre_form2: "Especialização em Neonatologia",
        sobre_form3: "Especialização em Saúde da Mulher",
        sobre_form4: "Especialização em Saúde da Família",
        sobre_form5: "Certificação em Consultoria em Amamentação",
        sobre_valores_title: "Missão e Valores",
        sobre_valores_text: "Proporcionar cuidado integral e humanizado, respeitando a individualidade de cada família e promovendo saúde, bem-estar e autonomia no processo de gestação, parto e pós-parto.",

        /* --- Serviços --- */
        servicos_title: "Nossos Serviços",
        servicos_subtitle: "Atendimento especializado e humanizado para cada momento da sua jornada.",
        serv1_title: "Consultoria em Enfermagem",
        serv1_desc: "Orientação profissional e personalizada sobre cuidados de saúde, prevenção de doenças e promoção do bem-estar.",
        serv2_title: "Consultoria para Gestantes",
        serv2_desc: "Acompanhamento completo durante a gestação, com orientações sobre preparo para o parto e cuidados com a saúde materna.",
        serv3_title: "Pré-natal",
        serv3_desc: "Consultas de pré-natal com avaliação completa da saúde da mãe e do bebê, exames de rotina e orientações essenciais.",
        serv4_title: "Pós-parto",
        serv4_desc: "Suporte no período pós-parto, com cuidados maternos, acompanhamento da recuperação e apoio emocional.",
        serv5_title: "Amamentação",
        serv5_desc: "Apoio e orientação especializada em amamentação, incluindo pega correta, produção de leite e resolução de dificuldades.",
        serv6_title: "Cuidados com Recém-nascido",
        serv6_desc: "Orientação sobre cuidados básicos do recém-nascido, como banho, sono, alimentação e sinais de alerta.",
        serv7_title: "Atendimento Domiciliar",
        serv7_desc: "Consultoria no conforto da sua casa, com atendimento personalizado e ambiente familiar para toda a família.",
        serv8_title: "Educação em Saúde",
        serv8_desc: "Palestras, workshops e materiais educativos sobre saúde, prevenção e cuidados para famílias e profissionais.",
        btn_learn_more: "Saiba Mais",

        /* --- Diferenciais --- */
        diferenciais_title: "Nossos Diferenciais",
        diferenciais_subtitle: "O que nos torna a escolha certa para cuidar da sua família.",
        dif1_title: "Atendimento Humanizado",
        dif1_desc: "Cada atendimento é feito com empatia, respeito e sensibilidade, valorizando a história e as necessidades de cada família.",
        dif2_title: "Atendimento Personalizado",
        dif2_desc: "Planos de cuidados individualizados, pensados especificamente para a realidade e necessidades de cada paciente.",
        dif3_title: "Experiência Profissional",
        dif3_desc: "Mais de 15 anos de experiência clínica, com formação contínua e atualização nas melhores práticas de enfermagem.",
        dif4_title: "Suporte Contínuo",
        dif4_desc: "Acompanhamento antes, durante e depois do atendimento, com disponibilidade para tirar dúvidas e oferecer orientação.",

        /* --- Como Funciona --- */
        como_title: "Como Funciona",
        como_subtitle: "Nosso processo é simples, organizado e pensado para o seu conforto.",
        etapa1_title: "Agendamento",
        etapa1_desc: "Entre em contato pelo formulário, WhatsApp ou telefone e agende seu horário da forma mais conveniente.",
        etapa2_title: "Avaliação",
        etapa2_desc: "Na primeira consulta, realizamos uma avaliação completa para entender suas necessidades e objetivos.",
        etapa3_title: "Plano de Cuidados",
        etapa3_desc: "Elaboramos um plano personalizado com orientações claras e práticas para o seu bem-estar e da sua família.",
        etapa4_title: "Acompanhamento",
        etapa4_desc: "Fazemos o acompanhamento contínuo, ajustando o plano conforme necessário e garantindo resultados.",

        /* --- Depoimentos --- */
        depoimentos_title: "O que Dizem Nossas Famílias",
        depoimentos_subtitle: "Histórias reais de quem confiou em nosso cuidado.",
        dep1_text: "\"A Rita transformou minha experiência de amamentação. Eu estava desesperada nos primeiros dias e ela me trouxe calma, conhecimento e confiança. Sou muito grata!\"",
        dep2_text: "\"O acompanhamento no pós-parto foi fundamental para nossa família. A Rita é extremamente atenciosa, profissional e carinhosa. Recomendo de olhos fechados!\"",
        dep3_text: "\"Tive uma gestação muito tranquila graças ao acompanhamento da Rita. Ela me orientou sobre tudo, desde a alimentação até a preparação para o parto. Profissional incrível!\"",

        /* --- FAQ --- */
        faq_title: "Perguntas Frequentes",
        faq_subtitle: "Tire suas dúvidas sobre nossos serviços.",
        faq1_pergunta: "Como posso agendar uma consulta?",
        faq1_resposta: "Você pode agendar sua consulta pelo formulário de contato no site, pelo WhatsApp ou ligando diretamente. Responderemos o mais rápido possível para combinar o melhor horário.",
        faq2_pergunta: "Quais são os serviços disponíveis?",
        faq2_resposta: "Oferecemos consultoria em enfermagem, consultoria para gestantes, pré-natal, pós-parto, amamentação, cuidados com recém-nascido, atendimento domiciliar e educação em saúde.",
        faq3_pergunta: "Como funciona o atendimento domiciliar?",
        faq3_resposta: "O atendimento domiciliar leva todo o cuidado até a sua casa, no conforto e privacidade do seu lar. Basta agendar e informar o endereço para que possamos avaliar a disponibilidade.",
        faq4_pergunta: "Qual a duração de uma consulta?",
        faq4_resposta: "A duração varia conforme o tipo de atendimento. Em geral, as consultas duram entre 45 minutos e 1 hora e meia, garantindo tempo suficiente para uma avaliação completa.",
        faq5_pergunta: "Vocês aceitam convênios ou seguros?",
        faq5_resposta: "Atualmente trabalhamos com atendimento particular. Entre em contato para conhecer nossos valores e condições de pagamento. Também oferecemos pacotes com desconto para acompanhamento contínuo.",
        faq6_pergunta: "Desde quando posso iniciar o acompanhamento?",
        faq6_resposta: "O acompanhamento pode começar desde o planejamento da gravidez até o pós-parto e primeiros meses do bebê. Não há um momento \"tardio\" para buscar orientação profissional.",

        /* --- Contato --- */
        contato_title: "Entre em Contato",
        contato_subtitle: "Estamos prontas para cuidar de você e da sua família.",
        contato_info_title: "Fale Conosco",
        contato_info_text: "Estamos à disposição para atender você. Entre em contato pelo meio que preferir.",
        contato_endereco_label: "Endereço",
        contato_endereco: "Rua Exemplo, 123 – Centro\nSão Paulo – SP",

        /* --- Formulário --- */
        form_nome_label: "Nome completo",
        form_nome_placeholder: "Seu nome completo",
        form_tel_label: "Telefone",
        form_tel_placeholder: "(00) 00000-0000",
        form_email_label: "E-mail",
        form_email_placeholder: "seu@email.com",
        form_msg_label: "Mensagem",
        form_msg_ajuda: "Descreva brevemente como podemos ajudá-lo. Quanto mais detalhes você fornecer, melhor poderemos compreender sua necessidade.",
        form_msg_placeholder: "Descreva como podemos ajudar...",
        form_char_counter: "0 / 1500 caracteres",
        form_submit: "Solicitar Atendimento",

        /* --- Mensagens de validação --- */
        val_nome: "Por favor, insira um nome com pelo menos 3 caracteres.",
        val_telefone: "Por favor, insira um telefone válido.",
        val_email: "Por favor, insira um e-mail válido.",
        val_mensagem: "Por favor, escreva uma mensagem com pelo menos 10 caracteres.",
        form_sucesso: "Mensagem enviada com sucesso! Entraremos em contato em breve.",

        /* --- Footer --- */
        footer_desc: "Consultoria em Enfermagem e Saúde com atendimento humanizado e personalizado para toda a família.",
        footer_menu_title: "Menu Rápido",
        footer_social_title: "Redes Sociais",
        footer_instagram: "Instagram",
        footer_whatsapp: "WhatsApp",
        footer_facebook: "Facebook",
        footer_contato_title: "Contato",
        footer_contato_rua: "Rua Exemplo, 123",
        footer_contato_cidade: "Centro – São Paulo/SP",
        footer_copyright: "© 2024 Rita Fiuja – Consultoria em Enfermagem e Saúde. Todos os direitos reservados."
    },
    pt_revisado: {
        /* --- Meta / SEO --- */
        page_title: "Rita Fiuja – Consultoria em Enfermagem e Saúde",
        meta_description: "Rita Fiuja – Consultoria em Enfermagem e Saúde. Atendimento humanizado para gestantes, recém-nascidos e famílias.",
        meta_og_description: "Atendimento humanizado e personalizado em enfermagem. Cuidados com gestantes, recém-nascidos e famílias.",

        /* --- Menu de Navegação --- */
        nav_home: "Início",
        nav_about: "Sobre",
        nav_services: "Serviços",
        nav_differentials: "Diferenciais",
        nav_testimonials: "Depoimentos",
        nav_contact: "Contato",
        nav_cta: "Agendar Consultoria",

        /* --- Atributos alt de imagens --- */
        logo_alt: "Rita Fiuja – Consultoria em Enfermagem e Saúde",
        hero_img_alt: "Enfermeira Rita Fiuja atendendo com cuidado e humanização",
        sobre_img_alt: "Rita Fiuja – Enfermeira consultora",
        dep1_img_alt: "Foto de Camila Souza",
        dep2_img_alt: "Foto de Ana Beatriz",
        dep3_img_alt: "Foto de Juliana Martins",

        /* --- Atributos aria --- */
        btn_topo_label: "Voltar ao topo",

        /* --- Hero --- */
        hero_title: "Cuidando de quem Cuida",
        hero_subtitle: "Consultoria especializada em enfermagem com atendimento humanizado, personalizado e acolhedor para toda a família.",
        hero_btn_schedule: "Agendar Atendimento",
        hero_btn_services: "Conheça os Serviços",

        /* --- Sobre --- */
        sobre_title: "Sobre Rita Fiuja",
        sobre_text1: "Enfermeira com mais de 15 anos de experiência em saúde materno-infantil, Rita Fiuja dedica sua carreira ao cuidado humanizado de gestantes, recém-nascidos e famílias. Sua missão é proporcionar um acompanhamento acolhedor e profissional em cada fase da jornada da família.",
        sobre_text2: "Formada pela Universidade Federal com especializações em Neonatologia, Saúde da Mulher e Saúde da Família, Rita combina conhecimento técnico com sensibilidade humana para oferecer o melhor atendimento possível.",
        sobre_formacao_title: "Formação e Especializações",
        sobre_form1: "Graduação em Enfermagem",
        sobre_form2: "Especialização em Neonatologia",
        sobre_form3: "Especialização em Saúde da Mulher",
        sobre_form4: "Especialização em Saúde da Família",
        sobre_form5: "Certificação em Consultoria em Amamentação",
        sobre_valores_title: "Missão e Valores",
        sobre_valores_text: "Proporcionar cuidado integral e humanizado, respeitando a individualidade de cada família e promovendo saúde, bem-estar e autonomia no processo de gestação, parto e pós-parto.",

        /* --- Serviços --- */
        servicos_title: "Nossos Serviços",
        servicos_subtitle: "Atendimento especializado e humanizado para cada momento da sua jornada.",
        serv1_title: "Consultoria em Enfermagem",
        serv1_desc: "Orientação profissional e personalizada sobre cuidados de saúde, prevenção de doenças e promoção do bem-estar.",
        serv2_title: "Consultoria para Gestantes",
        serv2_desc: "Acompanhamento completo durante a gestação, com orientações sobre preparo para o parto e cuidados com a saúde materna.",
        serv3_title: "Pré-natal",
        serv3_desc: "Consultas de pré-natal com avaliação completa da saúde da mãe e do bebê, exames de rotina e orientações essenciais.",
        serv4_title: "Pós-parto",
        serv4_desc: "Suporte no período pós-parto, com cuidados maternos, acompanhamento da recuperação e apoio emocional.",
        serv5_title: "Amamentação",
        serv5_desc: "Apoio e orientação especializada em amamentação, incluindo pega correta, produção de leite e resolução de dificuldades.",
        serv6_title: "Cuidados com Recém-nascido",
        serv6_desc: "Orientação sobre cuidados básicos do recém-nascido, como banho, sono, alimentação e sinais de alerta.",
        serv7_title: "Atendimento Domiciliar",
        serv7_desc: "Consultoria no conforto da sua casa, com atendimento personalizado e ambiente familiar para toda a família.",
        serv8_title: "Educação em Saúde",
        serv8_desc: "Palestras, workshops e materiais educativos sobre saúde, prevenção e cuidados para famílias e profissionais.",
        btn_learn_more: "Saiba Mais",

        /* --- Diferenciais --- */
        diferenciais_title: "Nossos Diferenciais",
        diferenciais_subtitle: "O que nos torna a escolha certa para cuidar da sua família.",
        dif1_title: "Atendimento Humanizado",
        dif1_desc: "Cada atendimento é feito com empatia, respeito e sensibilidade, valorizando a história e as necessidades de cada família.",
        dif2_title: "Atendimento Personalizado",
        dif2_desc: "Planos de cuidados individualizados, pensados especificamente para a realidade e necessidades de cada paciente.",
        dif3_title: "Experiência Profissional",
        dif3_desc: "Mais de 15 anos de experiência clínica, com formação contínua e atualização nas melhores práticas de enfermagem.",
        dif4_title: "Suporte Contínuo",
        dif4_desc: "Acompanhamento antes, durante e depois do atendimento, com disponibilidade para tirar dúvidas e oferecer orientação.",

        /* --- Como Funciona --- */
        como_title: "Como Funciona",
        como_subtitle: "Nosso processo é simples, organizado e pensado para o seu conforto.",
        etapa1_title: "Agendamento",
        etapa1_desc: "Entre em contato pelo formulário, WhatsApp ou telefone e agende seu horário da forma mais conveniente.",
        etapa2_title: "Avaliação",
        etapa2_desc: "Na primeira consulta, realizamos uma avaliação completa para entender suas necessidades e objetivos.",
        etapa3_title: "Plano de Cuidados",
        etapa3_desc: "Elaboramos um plano personalizado com orientações claras e práticas para o seu bem-estar e da sua família.",
        etapa4_title: "Acompanhamento",
        etapa4_desc: "Fazemos o acompanhamento contínuo, ajustando o plano conforme necessário e garantindo resultados.",

        /* --- Depoimentos --- */
        depoimentos_title: "O que Dizem Nossas Famílias",
        depoimentos_subtitle: "Histórias reais de quem confiou em nosso cuidado.",
        dep1_text: "\"A Rita transformou minha experiência de amamentação. Eu estava desesperada nos primeiros dias e ela me trouxe calma, conhecimento e confiança. Sou muito grata!\"",
        dep2_text: "\"O acompanhamento no pós-parto foi fundamental para nossa família. A Rita é extremamente atenciosa, profissional e carinhosa. Recomendo de olhos fechados!\"",
        dep3_text: "\"Tive uma gestação muito tranquila graças ao acompanhamento da Rita. Ela me orientou sobre tudo, desde a alimentação até a preparação para o parto. Profissional incrível!\"",

        /* --- FAQ --- */
        faq_title: "Perguntas Frequentes",
        faq_subtitle: "Tire suas dúvidas sobre nossos serviços.",
        faq1_pergunta: "Como posso agendar uma consulta?",
        faq1_resposta: "Você pode agendar sua consulta pelo formulário de contato no site, pelo WhatsApp ou ligando diretamente. Responderemos o mais rápido possível para combinar o melhor horário.",
        faq2_pergunta: "Quais são os serviços disponíveis?",
        faq2_resposta: "Oferecemos consultoria em enfermagem, consultoria para gestantes, pré-natal, pós-parto, amamentação, cuidados com recém-nascido, atendimento domiciliar e educação em saúde.",
        faq3_pergunta: "Como funciona o atendimento domiciliar?",
        faq3_resposta: "O atendimento domiciliar leva todo o cuidado até a sua casa, no conforto e privacidade do seu lar. Basta agendar e informar o endereço para que possamos avaliar a disponibilidade.",
        faq4_pergunta: "Qual a duração de uma consulta?",
        faq4_resposta: "A duração varia conforme o tipo de atendimento. Em geral, as consultas duram entre 45 minutos e 1 hora e meia, garantindo tempo suficiente para uma avaliação completa.",
        faq5_pergunta: "Vocês aceitam convênios ou seguros?",
        faq5_resposta: "Atualmente trabalhamos com atendimento particular. Entre em contato para conhecer nossos valores e condições de pagamento. Também oferecemos pacotes com desconto para acompanhamento contínuo.",
        faq6_pergunta: "Desde quando posso iniciar o acompanhamento?",
        faq6_resposta: "O acompanhamento pode começar desde o planejamento da gravidez até o pós-parto e primeiros meses do bebê. Não há um momento \"tardio\" para buscar orientação profissional.",

        /* --- Contato --- */
        contato_title: "Entre em Contato",
        contato_subtitle: "Estamos prontas para cuidar de você e da sua família.",
        contato_info_title: "Fale Conosco",
        contato_info_text: "Estamos à disposição para atender você. Entre em contato pelo meio que preferir.",
        contato_endereco_label: "Endereço",
        contato_endereco: "Rua Exemplo, 123 – Centro\nSão Paulo – SP",

        /* --- Formulário --- */
        form_nome_label: "Nome completo",
        form_nome_placeholder: "Seu nome completo",
        form_tel_label: "Telefone",
        form_tel_placeholder: "(00) 00000-0000",
        form_email_label: "E-mail",
        form_email_placeholder: "seu@email.com",
        form_msg_label: "Mensagem",
        form_msg_ajuda: "Descreva brevemente como podemos ajudá-lo. Quanto mais detalhes você fornecer, melhor poderemos compreender sua necessidade.",
        form_msg_placeholder: "Descreva como podemos ajudar...",
        form_char_counter: "0 / 1500 caracteres",
        form_submit: "Solicitar Atendimento",

        /* --- Mensagens de validação --- */
        val_nome: "Por favor, insira um nome com pelo menos 3 caracteres.",
        val_telefone: "Por favor, insira um telefone válido.",
        val_email: "Por favor, insira um e-mail válido.",
        val_mensagem: "Por favor, escreva uma mensagem com pelo menos 10 caracteres.",
        form_sucesso: "Mensagem enviada com sucesso! Entraremos em contato em breve.",

        /* --- Footer --- */
        footer_desc: "Consultoria em Enfermagem e Saúde com atendimento humanizado e personalizado para toda a família.",
        footer_menu_title: "Menu Rápido",
        footer_social_title: "Redes Sociais",
        footer_instagram: "Instagram",
        footer_whatsapp: "WhatsApp",
        footer_facebook: "Facebook",
        footer_contato_title: "Contato",
        footer_contato_rua: "Rua Exemplo, 123",
        footer_contato_cidade: "Centro – São Paulo/SP",
        footer_copyright: "© 2024 Rita Fiuja – Consultoria em Enfermagem e Saúde. Todos os direitos reservados."
    },
    de: {
        /* --- Meta / SEO --- */
        page_title: "Rita Fiuja – Pflegeberatung und Gesundheit",
        meta_description: "Rita Fiuja – Pflegeberatung und Gesundheit. Menschliche Betreuung für Schwangere, Neugeborene und Familien.",
        meta_og_description: "Menschliche und individuelle Pflegeberatung. Betreuung für Schwangere, Neugeborene und Familien.",

        /* --- Menu de Navegação --- */
        nav_home: "Startseite",
        nav_about: "Über mich",
        nav_services: "Leistungen",
        nav_differentials: "Vorteile",
        nav_testimonials: "Referenzen",
        nav_contact: "Kontakt",
        nav_cta: "Beratung buchen",

        /* --- Atributos alt de imagens --- */
        logo_alt: "Rita Fiuja – Pflegeberatung und Gesundheit",
        hero_img_alt: "Krankenschwester Rita Fiuja mit fürsorglicher und menschlicher Betreuung",
        sobre_img_alt: "Rita Fiuja – Pflegeberaterin",
        dep1_img_alt: "Foto von Camila Souza",
        dep2_img_alt: "Foto von Ana Beatriz",
        dep3_img_alt: "Foto von Juliana Martins",

        /* --- Atributos aria --- */
        btn_topo_label: "Nach oben",

        /* --- Hero --- */
        hero_title: "Fürsorge für die Fürsorger",
        hero_subtitle: "Spezialisierte Pflegeberatung mit menschlicher, individueller und einfühlsamer Betreuung für die ganze Familie.",
        hero_btn_schedule: "Termin vereinbaren",
        hero_btn_services: "Leistungen entdecken",

        /* --- Sobre --- */
        sobre_title: "Über Rita Fiuja",
        sobre_text1: "Als Krankenschwester mit über 15 Jahren Erfahrung in der Mutter-Kind-Gesundheit widmet Rita Fiuja ihre Karriere der menschlichen Betreuung von Schwangeren, Neugeborenen und Familien. Ihre Mission ist es, eine einfühlsame und professionelle Begleitung in jeder Phase des Familienlebens zu bieten.",
        sobre_text2: "Absolventin der Bundesuniversität mit Spezialisierungen in Neonatologie, Frauengesundheit und Familiengesundheit, vereint Rita fachliches Wissen mit menschlicher Sensibilität, um die bestmögliche Betreuung zu gewährleisten.",
        sobre_formacao_title: "Ausbildung und Spezialisierungen",
        sobre_form1: "Abschluss in Krankenpflege",
        sobre_form2: "Spezialisierung in Neonatologie",
        sobre_form3: "Spezialisierung in Frauengesundheit",
        sobre_form4: "Spezialisierung in Familiengesundheit",
        sobre_form5: "Zertifizierung in Stillberatung",
        sobre_valores_title: "Mission und Werte",
        sobre_valores_text: "Ganzheitliche und menschliche Betreuung bieten, die Individualität jeder Familie respektieren und Gesundheit, Wohlbefinden und Autonomie im Prozess von Schwangerschaft, Geburt und Wochenbett fördern.",

        /* --- Serviços --- */
        servicos_title: "Unsere Leistungen",
        servicos_subtitle: "Spezialisierte und menschliche Betreuung für jeden Moment Ihrer Reise.",
        serv1_title: "Pflegeberatung",
        serv1_desc: "Professionelle und individuelle Beratung über Gesundheitspflege, Krankheitsvorbeugung und Förderung des Wohlbefindens.",
        serv2_title: "Schwangerschaftsberatung",
        serv2_desc: "Umfassende Begleitung während der Schwangerschaft mit Beratung zur Geburtsvorbereitung und zur mütterlichen Gesundheit.",
        serv3_title: "Vorsorgeuntersuchungen",
        serv3_desc: "Vorsorgeuntersuchungen mit vollständiger Beurteilung der Gesundheit von Mutter und Baby, Routineuntersuchungen und wesentliche Beratung.",
        serv4_title: "Wochenbettbetreuung",
        serv4_desc: "Unterstützung in der Wochenbettphase mit mütterlicher Pflege, Begleitung der Erholung und emotionaler Unterstützung.",
        serv5_title: "Stillberatung",
        serv5_desc: "Fachliche Unterstützung und Beratung beim Stillen, einschließlich korrektes Anlegen, Milchproduktion und Lösung von Schwierigkeiten.",
        serv6_title: "Neugeborenenpflege",
        serv6_desc: "Beratung über die Grundpflege des Neugeborenen, wie Baden, Schlaf, Ernährung und Warnsignale.",
        serv7_title: "Hausbesuche",
        serv7_desc: "Beratung im Komfort Ihres Zuhauses mit individueller Betreuung und familiärer Atmosphäre für die ganze Familie.",
        serv8_title: "Gesundheitserziehung",
        serv8_desc: "Vorträge, Workshops und Bildungsmaterialien über Gesundheit, Vorbeugung und Pflege für Familien und Fachkräfte.",
        btn_learn_more: "Mehr erfahren",

        /* --- Diferenciais --- */
        diferenciais_title: "Unsere Vorteile",
        diferenciais_subtitle: "Was uns zur richtigen Wahl für die Betreuung Ihrer Familie macht.",
        dif1_title: "Menschliche Betreuung",
        dif1_desc: "Jede Betreuung erfolgt mit Empathie, Respekt und Sensibilität, wobei die Geschichte und Bedürfnisse jeder Familie gewürdigt werden.",
        dif2_title: "Individuelle Betreuung",
        dif2_desc: "Individualisierte Pflegepläne, die speziell für die Realität und Bedürfnisse jedes Patienten gedacht sind.",
        dif3_title: "Berufserfahrung",
        dif3_desc: "Über 15 Jahre klinische Erfahrung mit kontinuierlicher Weiterbildung und Aktualisierung in den besten Pflegepraktiken.",
        dif4_title: "Kontinuierliche Unterstützung",
        dif4_desc: "Begleitung vor, während und nach der Betreuung, mit Verfügbarkeit für Fragen und Beratung.",

        /* --- Como Funciona --- */
        como_title: "So funktioniert es",
        como_subtitle: "Unser Prozess ist einfach, organisiert und auf Ihren Komfort ausgerichtet.",
        etapa1_title: "Terminvereinbarung",
        etapa1_desc: "Kontaktieren Sie uns über das Formular, WhatsApp oder Telefon und vereinbaren Sie Ihren Termin auf die bequemste Weise.",
        etapa2_title: "Erstberatung",
        etapa2_desc: "In der ersten Beratung führen wir eine vollständige Beurteilung durch, um Ihre Bedürfnisse und Ziele zu verstehen.",
        etapa3_title: "Pflegeplan",
        etapa3_desc: "Wir erstellen einen individuellen Plan mit klaren und praktischen Anweisungen für Ihr Wohlbefinden und das Ihrer Familie.",
        etapa4_title: "Begleitung",
        etapa4_desc: "Wir bieten kontinuierliche Begleitung, passen den Plan bei Bedarf an und gewährleisten Ergebnisse.",

        /* --- Depoimentos --- */
        depoimentos_title: "Was unsere Familien sagen",
        depoimentos_subtitle: "Wahre Geschichten von Menschen, die unserer Betreuung vertraut haben.",
        dep1_text: "\"Rita hat mein Stillerlebnis verwandelt. In den ersten Tagen war ich verzweifelt, und sie brachte mir Ruhe, Wissen und Vertrauen. Ich bin sehr dankbar!\"",
        dep2_text: "\"Die Wochenbettbetreuung war entscheidend für unsere Familie. Rita ist äußerst aufmerksam, professionell und liebevoll. Ich empfehle sie uneingeschränkt!\"",
        dep3_text: "\"Dank Ritas Begleitung hatte ich eine sehr ruhige Schwangerschaft. Sie hat mich über alles beraten, von der Ernährung bis zur Geburtsvorbereitung. Eine unglaubliche Fachkraft!\"",

        /* --- FAQ --- */
        faq_title: "Häufig gestellte Fragen",
        faq_subtitle: "Klären Sie Ihre Fragen zu unseren Leistungen.",
        faq1_pergunta: "Wie kann ich einen Termin vereinbaren?",
        faq1_resposta: "Sie können Ihren Termin über das Kontaktformular auf der Website, per WhatsApp oder direkt anrufen vereinbaren. Wir antworten so schnell wie möglich, um den besten Termin zu vereinbaren.",
        faq2_pergunta: "Welche Leistungen sind verfügbar?",
        faq2_resposta: "Wir bieten Pflegeberatung, Schwangerschaftsberatung, Vorsorgeuntersuchungen, Wochenbettbetreuung, Stillberatung, Neugeborenenpflege, Hausbesuche und Gesundheitserziehung an.",
        faq3_pergunta: "Wie funktionieren die Hausbesuche?",
        faq3_resposta: "Der Hausbesuch bringt die gesamte Betreuung zu Ihnen nach Hause, im Komfort und in der Privatsphäre Ihres Zuhauses. Es genügt, einen Termin zu vereinbaren und die Adresse mitzuteilen, damit wir die Verfügbarkeit prüfen können.",
        faq4_pergunta: "Wie lange dauert eine Beratung?",
        faq4_resposta: "Die Dauer variiert je nach Art der Betreuung. Im Allgemeinen dauern die Beratungen zwischen 45 Minuten und 1,5 Stunden, um ausreichend Zeit für eine vollständige Beurteilung zu gewährleisten.",
        faq5_pergunta: "Akzeptieren Sie Versicherungen oder Krankenkassen?",
        faq5_resposta: "Derzeit arbeiten wir mit Privatzahlungen. Kontaktieren Sie uns, um unsere Preise und Zahlungsbedingungen zu erfahren. Wir bieten auch Pakete mit Rabatt für kontinuierliche Begleitung an.",
        faq6_pergunta: "Ab wann kann ich die Begleitung beginnen?",
        faq6_resposta: "Die Begleitung kann von der Schwangerschaftsplanung bis zum Wochenbett und den ersten Monaten des Babys beginnen. Es gibt keinen \"späten\" Zeitpunkt, um professionelle Beratung zu suchen.",

        /* --- Contato --- */
        contato_title: "Kontakt aufnehmen",
        contato_subtitle: "Wir sind bereit, uns um Sie und Ihre Familie zu kümmern.",
        contato_info_title: "Sprechen Sie mit uns",
        contato_info_text: "Wir stehen Ihnen zur Verfügung. Kontaktieren Sie uns über den Weg Ihrer Wahl.",
        contato_endereco_label: "Adresse",
        contato_endereco: "Rua Exemplo, 123 – Zentrum\nSão Paulo – SP",

        /* --- Formulário --- */
        form_nome_label: "Vollständiger Name",
        form_nome_placeholder: "Ihr vollständiger Name",
        form_tel_label: "Telefon",
        form_tel_placeholder: "(00) 00000-0000",
        form_email_label: "E-Mail",
        form_email_placeholder: "ihre@email.com",
        form_msg_label: "Nachricht",
        form_msg_ajuda: "Beschreiben Sie kurz, wie wir Ihnen helfen können. Je mehr Informationen Sie angeben, desto besser können wir Ihr Anliegen verstehen.",
        form_msg_placeholder: "Beschreiben Sie, wie wir helfen können...",
        form_char_counter: "0 / 1500 Zeichen",
        form_submit: "Betreuung anfordern",

        /* --- Mensagens de validação --- */
        val_nome: "Bitte geben Sie einen Namen mit mindestens 3 Zeichen ein.",
        val_telefone: "Bitte geben Sie eine gültige Telefonnummer ein.",
        val_email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        val_mensagem: "Bitte schreiben Sie eine Nachricht mit mindestens 10 Zeichen.",
        form_sucesso: "Nachricht erfolgreich gesendet! Wir werden uns in Kürze mit Ihnen in Verbindung setzen.",

        /* --- Footer --- */
        footer_desc: "Pflegeberatung und Gesundheit mit menschlicher und individueller Betreuung für die ganze Familie.",
        footer_menu_title: "Schnellmenü",
        footer_social_title: "Soziale Netzwerke",
        footer_instagram: "Instagram",
        footer_whatsapp: "WhatsApp",
        footer_facebook: "Facebook",
        footer_contato_title: "Kontakt",
        footer_contato_rua: "Rua Exemplo, 123",
        footer_contato_cidade: "Zentrum – São Paulo/SP",
        footer_copyright: "© 2024 Rita Fiuja – Pflegeberatung und Gesundheit. Alle Rechte vorbehalten."
    }
};
const numeroWhatsApp = "4917670831577"; // Troque pelo seu número


/* ============================================
   IDIOMA PADRÃO
   ============================================
   Altere esta variável para definir qual idioma
   será usado por padrão no site.
   Opções disponíveis: "pt" ou "de"
*/
const IDIOMA_PADRAO = "pt";


/* ============================================
   VARIÁVEL GLOBAL DO IDIOMA ATUAL
   ============================================
   Armazena o idioma atualmente selecionado.
*/
var idiomaAtual = IDIOMA_PADRAO;


/* ============================================
   saveLanguage()
   ============================================
   Salva o idioma escolhido pelo utilizador
   no LocalStorage do navegador.
*/
function saveLanguage(lang) {
    try {
        localStorage.setItem('ritaFiuja_language', lang);
    } catch (e) {
        // LocalStorage não disponível (modo privado, etc.)
        console.warn('Não foi possível salvar o idioma no LocalStorage.');
    }
}


/* ============================================
   loadLanguage()
   ============================================
   Carrega o idioma salvo no LocalStorage.
   Se não houver idioma salvo, retorna o idioma
   padrão definido na constante IDIOMA_PADRAO.
*/
function loadLanguage() {
    try {
        var savedLang = localStorage.getItem('ritaFiuja_language');
        if (savedLang && translations[savedLang]) {
            return savedLang;
        }
    } catch (e) {
        // LocalStorage não disponível
    }
    return IDIOMA_PADRAO;
}


/* ============================================
   translatePage()
   ============================================
   Percorre todos os elementos da página que
   possuem atributos data-i18n, data-i18n-placeholder,
   data-i18n-alt ou data-i18n-aria e substitui
   o seu conteúdo pela tradução correspondente.
*/
function translatePage() {
    var t = translations[idiomaAtual];
    if (!t) return;

    // 1. Traduzir textContent dos elementos com data-i18n
    var elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        if (t[key]) {
            // Se o elemento contém <br>, preservar
            if (el.tagName === 'P' || el.tagName === 'SPAN') {
                // Verificar se a tradução contém \n para converter em <br>
                if (t[key].includes('\n')) {
                    el.innerHTML = t[key].replace(/\n/g, '<br>');
                } else {
                    el.textContent = t[key];
                }
            } else {
                el.textContent = t[key];
            }
        }
    });

    // 2. Traduzir placeholders dos inputs com data-i18n-placeholder
    var placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(function(el) {
        var key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    // 3. Traduzir atributos alt das imagens com data-i18n-alt
    var altElements = document.querySelectorAll('[data-i18n-alt]');
    altElements.forEach(function(el) {
        var key = el.getAttribute('data-i18n-alt');
        if (t[key]) {
            el.alt = t[key];
        }
    });

    // 4. Traduzir atributos aria-label com data-i18n-aria
    var ariaElements = document.querySelectorAll('[data-i18n-aria]');
    ariaElements.forEach(function(el) {
        var key = el.getAttribute('data-i18n-aria');
        if (t[key]) {
            el.setAttribute('aria-label', t[key]);
        }
    });

    // 5. Atualizar meta tags dinamicamente
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t.meta_description) {
        metaDesc.setAttribute('content', t.meta_description);
    }
    var metaOgDesc = document.querySelector('meta[property="og:description"]');
    if (metaOgDesc && t.meta_og_description) {
        metaOgDesc.setAttribute('content', t.meta_og_description);
    }

    // 6. Atualizar o lang do HTML
    document.documentElement.lang = (idiomaAtual === 'de') ? 'de-DE' : 'pt-BR';

    // 7. Atualizar o título da página
    document.title = t.page_title || '';
}


/* ============================================
   changeLanguage()
   ============================================
   Altera o idioma do site para o idioma
   especificado, atualiza a interface e salva
   a preferência no LocalStorage.
*/
function changeLanguage(lang) {
    // Verificar se o idioma é válido
    if (!translations[lang]) {
        console.warn('Idioma não disponível:', lang);
        return;
    }

    // Atualizar variável global
    idiomaAtual = lang;

    // Traduzir toda a página
    translatePage();

    // Atualizar o seletor visual de idioma
    updateLangSelector();

    // Salvar preferência no LocalStorage
    saveLanguage(lang);

    // Re-executar validação do formulário com novo idioma
    atualizarValidacaoFormulario();
}


/* ============================================
   updateLangSelector()
   ============================================
   Atualiza o dropdown de idioma para refletir
   o idioma atualmente selecionado:
   - Atualiza a bandeira e nome no botão trigger
   - Atualiza a classe active nos itens da lista
   - Atualiza aria-selected
*/
function updateLangSelector() {
    var t = translations[idiomaAtual];
    if (!t) return;

    // Atualizar o botão trigger (idioma atual exibido)
    var triggerFlag = document.getElementById('langCurrentFlag');
    var triggerName = document.getElementById('langCurrentName');
    if (triggerFlag) {
        triggerFlag.textContent = idiomaAtual === 'de' ? '🇩🇪' : '🇧🇷';
    }
    if (triggerName) {
        triggerName.textContent = idiomaAtual === 'de' ? 'Deutsch' : 'Português';
    }

    // Atualizar os itens da lista do dropdown
    var dropdownItems = document.querySelectorAll('.lang-dropdown-item');
    dropdownItems.forEach(function(item) {
        var itemLang = item.getAttribute('data-lang');
        if (itemLang === idiomaAtual) {
            item.classList.add('active');
            item.setAttribute('aria-selected', 'true');
        } else {
            item.classList.remove('active');
            item.setAttribute('aria-selected', 'false');
        }
    });
}


/* ============================================
   VALIDAÇÃO DO FORMULÁRIO (com tradução)
   ============================================
   Atualiza as mensagens de validação do
   formulário conforme o idioma selecionado.
*/

// Função para obter mensagem de erro no idioma atual
function getValMessage(key) {
    return translations[idiomaAtual][key] || key;
}

// Função para validar o nome
function validarNome(nome) {
    if (nome.trim().length < 3) {
        return getValMessage('val_nome');
    }
    return '';
}

// Função para validar o telefone
function validarTelefone(telefone) {
    var numeros = telefone.replace(/\D/g, '');
    if (numeros.length < 10) {
        return getValMessage('val_telefone');
    }
    return '';
}

// Função para validar o email
function validarEmail(email) {
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        return getValMessage('val_email');
    }
    return '';
}

// Função para validar a mensagem
function validarMensagem(mensagem) {
    if (mensagem.trim().length < 10) {
        return getValMessage('val_mensagem');
    }
    return '';
}

// Função para atualizar as referências de validação
function atualizarValidacaoFormulario() {
    // A validação é chamada dinamicamente no submit,
    // então as mensagens já usam getValMessage()
    // que busca o idioma atual.
}

// Evento de submissão do formulário
var contatoForm = document.getElementById('contatoForm');

contatoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var nome = document.getElementById('nome').value;
    var telefone = document.getElementById('telefone').value;
    var email = document.getElementById('email').value;
    var mensagem = document.getElementById('mensagem').value;

    const texto =
        `Olá!

        Meu nome é ${nome}

        Telefone: ${telefone}

        Mensagem:
        ${mensagem}`;


    const url =
    `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

    // Limpar mensagens de erro anteriores
    document.getElementById('erroNome').textContent = '';
    document.getElementById('erroTelefone').textContent = '';
    document.getElementById('erroEmail').textContent = '';
    document.getElementById('erroMensagem').textContent = '';
    document.getElementById('formSucesso').textContent = '';
    
    var temErro = false;
    
    var erroNome = validarNome(nome);
    if (erroNome) {
        document.getElementById('erroNome').textContent = erroNome;
        temErro = true;
    }
    
    var erroTelefone = validarTelefone(telefone);
    if (erroTelefone) {
        document.getElementById('erroTelefone').textContent = erroTelefone;
        temErro = true;
    }
    
    var erroEmail = validarEmail(email);
    if (erroEmail) {
        document.getElementById('erroEmail').textContent = erroEmail;
        temErro = true;
    }
    
    var erroMensagem = validarMensagem(mensagem);
    if (erroMensagem) {
        document.getElementById('erroMensagem').textContent = erroMensagem;
        temErro = true;
    }
    
    if (!temErro) {
        document.getElementById('formSucesso').textContent = 
            getValMessage('form_sucesso');
        window.open(url, "_blank");
        contatoForm.reset();


    }
});


/* ============================================
   MENU RESPONSIVO (HAMBÚRGUER)
   ============================================ */

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

function toggleMenu() {
    navMenu.classList.toggle('aberto');
    hamburger.classList.toggle('ativo');
}

hamburger.addEventListener('click', toggleMenu);

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        navMenu.classList.remove('aberto');
        hamburger.classList.remove('ativo');
    });
});

document.addEventListener('click', function(event) {
    if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
        navMenu.classList.remove('aberto');
        hamburger.classList.remove('ativo');
    }
});


/* ============================================
   SCROLL SUAVE
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        var targetId = this.getAttribute('href');
        var targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            var headerHeight = document.querySelector('.header').offsetHeight;
            var targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});


/* ============================================
   HEADER COM SOMBRA AO ROLAR
   ============================================ */

var header = document.getElementById('header');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


/* ============================================
   BOTÃO VOLTAR AO TOPO
   ============================================ */

var btnTopo = document.getElementById('btnTopo');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        btnTopo.classList.add('visivel');
    } else {
        btnTopo.classList.remove('visivel');
    }
});

btnTopo.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


/* ============================================
   ACCORDION DO FAQ
   ============================================ */

var faqPerguntas = document.querySelectorAll('.faq-pergunta');

faqPerguntas.forEach(function(pergunta) {
    pergunta.addEventListener('click', function() {
        var estaAberto = this.classList.contains('active');
        
        faqPerguntas.forEach(function(p) {
            p.classList.remove('active');
            p.setAttribute('aria-expanded', 'false');
            p.nextElementSibling.style.maxHeight = null;
        });
        
        if (!estaAberto) {
            this.classList.add('active');
            this.setAttribute('aria-expanded', 'true');
            var resposta = this.nextElementSibling;
            resposta.style.maxHeight = resposta.scrollHeight + 'px';
        }
    });
});


/* ============================================
   MÁSCARA DE TELEFONE
   ============================================ */

var campoTelefone = document.getElementById('telefone');

campoTelefone.addEventListener('input', function(e) {
    var valor = e.target.value.replace(/\D/g, '');
    
    if (valor.length <= 11) {
        valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
        valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
    }
    
    e.target.value = valor;
});


/* ============================================
   EFEITOS DE ROLAGEM (FADE-IN)
   ============================================ */

var seccoesFadeIn = document.querySelectorAll(
    '.sobre, .servicos, .diferenciais, .como-funciona, .depoimentos, .faq, .contato'
);

seccoesFadeIn.forEach(function(seccao) {
    seccao.classList.add('fade-in');
});

function verificarVisibilidade() {
    var elementos = document.querySelectorAll('.fade-in');
    
    elementos.forEach(function(elemento) {
        var posicao = elemento.getBoundingClientRect();
        var alturaJanela = window.innerHeight;
        
        if (posicao.top < alturaJanela * 0.85) {
            elemento.classList.add('visivel');
        }
    });
}

window.addEventListener('scroll', verificarVisibilidade);
window.addEventListener('load', verificarVisibilidade);


/* ============================================
   FECHAR MENU AO REDIMENSIONAR
   ============================================ */

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('aberto');
        hamburger.classList.remove('ativo');
    }
});


/* ============================================
   DROPDOWN DE IDIOMA – FUNCIONALIDADES
   ============================================
*/

// Referências DOM
var langSelector = document.getElementById('langSelector');
var langTrigger = document.getElementById('langDropdownTrigger');
var langDropdownList = document.getElementById('langDropdownList');
var langDropdownItems = document.querySelectorAll('.lang-dropdown-item');

function openLangDropdown() {
    langTrigger.setAttribute('aria-expanded', 'true');
    langDropdownList.classList.add('open');
}

function closeLangDropdown() {
    langTrigger.setAttribute('aria-expanded', 'false');
    langDropdownList.classList.remove('open');
}

function toggleLangDropdown() {
    var isOpen = langTrigger.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
        closeLangDropdown();
    } else {
        openLangDropdown();
    }
}

function selectLanguage(lang) {
    changeLanguage(lang);
    closeLangDropdown();
}

// Evento de clique no botão trigger
langTrigger.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleLangDropdown();
});

// Evento de clique em cada item do dropdown
langDropdownItems.forEach(function(item) {
    item.addEventListener('click', function(e) {
        e.stopPropagation();
        var lang = this.getAttribute('data-lang');
        selectLanguage(lang);
    });
});

// Fechar dropdown ao clicar fora
function handleClickOutside(event) {
    if (langSelector && !langSelector.contains(event.target)) {
        closeLangDropdown();
    }
}
document.addEventListener('click', handleClickOutside);
document.addEventListener('touchstart', handleClickOutside);

// Navegação por teclado
document.addEventListener('keydown', function(e) {
    if (!langDropdownList.classList.contains('open')) return;

    switch (e.key) {
        case 'Escape':
            closeLangDropdown();
            langTrigger.focus();
            e.preventDefault();
            break;
        case 'ArrowDown':
            e.preventDefault();
            focusNextItem();
            break;
        case 'ArrowUp':
            e.preventDefault();
            focusPreviousItem();
            break;
        case 'Home':
            e.preventDefault();
            focusFirstItem();
            break;
        case 'End':
            e.preventDefault();
            focusLastItem();
            break;
        case 'Enter':
        case ' ':
            e.preventDefault();
            var focused = document.activeElement;
            if (focused && focused.classList.contains('lang-dropdown-item')) {
                var lang = focused.getAttribute('data-lang');
                selectLanguage(lang);
            }
            break;
    }
});

function getVisibleItems() {
    return Array.from(langDropdownList.querySelectorAll('.lang-dropdown-item'));
}

function focusItemByIndex(index) {
    var items = getVisibleItems();
    if (items.length === 0) return;
    index = Math.max(0, Math.min(index, items.length - 1));
    items[index].focus();
}

function focusNextItem() {
    var items = getVisibleItems();
    var current = document.activeElement;
    var idx = items.indexOf(current);
    if (idx === -1) idx = -1;
    focusItemByIndex(idx + 1);
}

function focusPreviousItem() {
    var items = getVisibleItems();
    var current = document.activeElement;
    var idx = items.indexOf(current);
    if (idx <= 0) {
        // Voltar foco ao trigger
        closeLangDropdown();
        langTrigger.focus();
    } else {
        focusItemByIndex(idx - 1);
    }
}

function focusFirstItem() {
    focusItemByIndex(0);
}

function focusLastItem() {
    var items = getVisibleItems();
    focusItemByIndex(items.length - 1);
}


/* ============================================
   INICIALIZAÇÃO DO SELETOR DE IDIOMA
   ============================================
   Ao carregar a página, carrega o idioma salvo
   no LocalStorage (ou o idioma padrão) e aplica
   as traduções automaticamente.
*/
document.addEventListener('DOMContentLoaded', function() {
    // Carregar idioma salvo ou usar o padrão
    idiomaAtual = loadLanguage();
    
    // Traduzir a página com o idioma carregado
    translatePage();
    
    // Atualizar o seletor visual
    updateLangSelector();

    // No mobile, mover o seletor para dentro do menu hambúrguer
    moveLangSelectorOnMobile();
});


/* ============================================
   MOVER SELETOR DE IDIOMA PARA O MENU MOBILE
   ============================================
   Em dispositivos com ecrã até 768px, o seletor
   é movido para dentro do menu hambúrguer para
   melhor acessibilidade. Ao redimensionar para
   desktop, volta à posição original no header.
*/
function moveLangSelectorOnMobile() {
    var isMobile = window.innerWidth <= 768;
    if (isMobile && langSelector.parentElement === document.querySelector('.header-container')) {
        navMenu.appendChild(langSelector);
    } else if (!isMobile && langSelector.parentElement === navMenu) {
        document.querySelector('.header-container').insertBefore(langSelector, hamburger);
    }
}

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('aberto');
        hamburger.classList.remove('ativo');
        closeLangDropdown();
    }
    moveLangSelectorOnMobile();
});


/* ============================================
   CONTADOR DE CARACTERES DO FORMULÁRIO
   ============================================
   Funcionalidades:
   - Contador de caracteres em tempo real (max 1500)
   - Barra de progresso visual com animação suave
   - Alteração de cor conforme o limite é atingido:
     * Verde (#144D35) até 80%
     * Dourado (#D4AF37) entre 80% e 95%
     * Vermelho (#C0392B) acima de 95%
   - Texto traduzido automaticamente via i18n
   * Preparado para futura integração com WhatsApp
*/

/* Limite máximo de caracteres da mensagem */
var LIMITE_CARACTERES = 1500;

/* ============================================
   ATUALIZAR O CONTADOR DE CARACTERES
   ============================================
   Atualiza o texto do contador em tempo real
   conforme o usuário digita na textarea.
*/
function updateCharacterCounter() {
    var textarea = document.getElementById('mensagem');
    var counterText = document.querySelector('.char-counter-text');
    if (!textarea || !counterText) return;

    var quantidade = textarea.value.length;

    // Obter a palavra "caracteres" ou "Zeichen" traduzida
    var palavra = (idiomaAtual === 'de') ? 'Zeichen' : 'caracteres';

    counterText.textContent = quantidade + ' / ' + LIMITE_CARACTERES + ' ' + palavra;
}

/* ============================================
   ATUALIZAR A BARRA DE PROGRESSO
   ============================================
   Calcula a percentagem utilizada e ajusta
   a largura da barra de preenchimento.
*/
function updateProgressBar() {
    var textarea = document.getElementById('mensagem');
    var progressBar = document.getElementById('charProgressFill');
    if (!textarea || !progressBar) return;

    var quantidade = textarea.value.length;
    var percentagem = (quantidade / LIMITE_CARACTERES) * 100;

    progressBar.style.width = percentagem + '%';
}

/* ============================================
   ATUALIZAR A COR DO CONTADOR E DA BARRA
   ============================================
   Altera as classes CSS do texto e da barra
   conforme a percentagem de uso:
   - Até 80%: verde (normal)
   - 80% a 95%: dourado (atenção)
   - Acima de 95%: vermelho (limite próximo)
*/
function updateCounterColor() {
    var textarea = document.getElementById('mensagem');
    var counterText = document.querySelector('.char-counter-text');
    var progressBar = document.getElementById('charProgressFill');
    if (!textarea || !counterText || !progressBar) return;

    var quantidade = textarea.value.length;
    var percentagem = (quantidade / LIMITE_CARACTERES) * 100;

    // Remover todas as classes de estado
    counterText.classList.remove('atencao', 'limite');
    progressBar.classList.remove('atencao', 'limite');

    if (percentagem > 95) {
        // Limite próximo – vermelho
        counterText.classList.add('limite');
        progressBar.classList.add('limite');
    } else if (percentagem > 80) {
        // Atenção – dourado
        counterText.classList.add('atencao');
        progressBar.classList.add('atencao');
    }
    // Acima de 80%: mantem a cor verde padrão (sem classe extra)
}

/* ============================================
   INICIALIZAR O CONTADOR DE CARACTERES
   ============================================
   Associa o evento 'input' à textarea para
   atualizar o contador, a barra e as cores
   em tempo real.
*/
function initCharacterCounter() {
    var textarea = document.getElementById('mensagem');
    if (!textarea) return;

    textarea.addEventListener('input', function() {
        updateCharacterCounter();
        updateProgressBar();
        updateCounterColor();
    });

    // Inicializar o estado ao carregar
    updateCharacterCounter();
    updateProgressBar();
    updateCounterColor();
}

// Inicializar o contador ao carregar o DOM
initCharacterCounter();
