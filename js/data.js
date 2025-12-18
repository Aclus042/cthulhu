/**
 * Call of Cthulhu - Dados do Sistema
 * Perícias, Armas e Itens (7ª Edição)
 */

var Data = (function() {
    
    // ========================================
    // PERÍCIAS — CATEGORIAS ORGANIZADAS POR USO
    // ========================================
    
    var skillCategories = {
        investigation: { 
            name: 'Investigação', 
            icon: '🔍', 
            description: 'Busca de pistas, análise de cenas e interpretação de evidências',
            order: 1
        },
        interpersonal: { 
            name: 'Interpessoal', 
            icon: '🗣️', 
            description: 'Interação humana, persuasão e manipulação',
            order: 2
        },
        combat: { 
            name: 'Combate', 
            icon: '⚔️', 
            description: 'Confronto físico, armas corpo a corpo e de fogo',
            order: 3
        },
        physical: { 
            name: 'Física & Furtividade', 
            icon: '🏃', 
            description: 'Movimentação, atletismo e ações furtivas',
            order: 4
        },
        science: { 
            name: 'Ciências & Conhecimento', 
            icon: '📖', 
            description: 'Perícias acadêmicas, técnicas e científicas',
            order: 5
        },
        technical: { 
            name: 'Técnica & Ofícios', 
            icon: '🔧', 
            description: 'Perícias práticas, consertos e operações',
            order: 6
        },
        special: { 
            name: 'Outras & Especiais', 
            icon: '✨', 
            description: 'Perícias raras, idiomas e habilidades especiais',
            order: 7
        }
    };
    
    var baseSkills = [
        // ========================================
        // INVESTIGAÇÃO — Busca e análise
        // ========================================
        { id: 'spot_hidden', name: 'Encontrar', base: 25, category: 'investigation' },
        { id: 'listen', name: 'Escutar', base: 20, category: 'investigation' },
        { id: 'library_use', name: 'Usar Biblioteca', base: 20, category: 'investigation' },
        { id: 'track', name: 'Rastrear', base: 10, category: 'investigation' },
        { id: 'psychology', name: 'Psicologia', base: 10, category: 'investigation' },
        { id: 'appraise', name: 'Avaliar', base: 5, category: 'investigation' },
        
        // ========================================
        // INTERPESSOAL — Interação humana
        // ========================================
        { id: 'charm', name: 'Charme', base: 15, category: 'interpersonal' },
        { id: 'fast_talk', name: 'Lábia', base: 5, category: 'interpersonal' },
        { id: 'intimidate', name: 'Intimidação', base: 15, category: 'interpersonal' },
        { id: 'persuade', name: 'Persuasão', base: 10, category: 'interpersonal' },
        { id: 'disguise', name: 'Disfarce', base: 5, category: 'interpersonal' },
        
        // ========================================
        // COMBATE — Conflito físico
        // ========================================
        { id: 'dodge', name: 'Esquiva', base: 0, category: 'combat', combat: true, derived: 'dex/2' },
        { id: 'fighting_brawl', name: 'Briga', base: 25, category: 'combat', combat: true },
        { id: 'throw', name: 'Arremessar', base: 20, category: 'combat', combat: true },
        { id: 'firearms_handgun', name: 'Armas de Fogo (Revólver)', base: 20, category: 'combat', combat: true },
        { id: 'firearms_rifle', name: 'Armas de Fogo (Rifle/Espingarda)', base: 25, category: 'combat', combat: true },
        // Armas especializadas (menos comuns)
        { id: 'fighting_sword', name: 'Luta (Espada)', base: 20, category: 'combat', combat: true, uncommon: true },
        { id: 'fighting_axe', name: 'Luta (Machado)', base: 15, category: 'combat', combat: true, uncommon: true },
        { id: 'fighting_flail', name: 'Luta (Mangual)', base: 10, category: 'combat', combat: true, uncommon: true },
        { id: 'fighting_garrote', name: 'Luta (Garrote)', base: 15, category: 'combat', combat: true, uncommon: true },
        { id: 'fighting_spear', name: 'Luta (Lança)', base: 20, category: 'combat', combat: true, uncommon: true },
        { id: 'fighting_whip', name: 'Luta (Chicote)', base: 5, category: 'combat', combat: true, uncommon: true },
        { id: 'firearms_smg', name: 'Armas de Fogo (Submetralhadora)', base: 15, category: 'combat', combat: true, uncommon: true },
        { id: 'firearms_mg', name: 'Armas de Fogo (Metralhadora)', base: 10, category: 'combat', combat: true, uncommon: true },
        { id: 'firearms_bow', name: 'Armas de Fogo (Arco)', base: 15, category: 'combat', combat: true, uncommon: true },
        
        // ========================================
        // FÍSICA & FURTIVIDADE — Movimentação
        // ========================================
        { id: 'climb', name: 'Escalar', base: 20, category: 'physical' },
        { id: 'jump', name: 'Saltar', base: 20, category: 'physical' },
        { id: 'swim', name: 'Natação', base: 20, category: 'physical' },
        { id: 'stealth', name: 'Furtividade', base: 20, category: 'physical' },
        { id: 'sleight_hand', name: 'Prestidigitação', base: 10, category: 'physical' },
        { id: 'ride', name: 'Cavalgar', base: 5, category: 'physical' },
        
        // ========================================
        // CIÊNCIAS & CONHECIMENTO — Acadêmicas
        // ========================================
        { id: 'history', name: 'História', base: 5, category: 'science' },
        { id: 'natural_world', name: 'Mundo Natural', base: 10, category: 'science' },
        { id: 'occult', name: 'Ocultismo', base: 5, category: 'science' },
        { id: 'anthropology', name: 'Antropologia', base: 1, category: 'science' },
        { id: 'archaeology', name: 'Arqueologia', base: 1, category: 'science' },
        { id: 'law', name: 'Direito', base: 5, category: 'science' },
        { id: 'accounting', name: 'Contabilidade', base: 5, category: 'science' },
        { id: 'medicine', name: 'Medicina', base: 1, category: 'science' },
        { id: 'science_biology', name: 'Ciência (Biologia)', base: 1, category: 'science' },
        { id: 'science_chemistry', name: 'Ciência (Química)', base: 1, category: 'science' },
        { id: 'science_physics', name: 'Ciência (Física)', base: 1, category: 'science' },
        
        // ========================================
        // TÉCNICA & OFÍCIOS — Habilidades práticas
        // ========================================
        { id: 'first_aid', name: 'Primeiros Socorros', base: 30, category: 'technical' },
        { id: 'drive_auto', name: 'Dirigir Automóvel', base: 20, category: 'technical' },
        { id: 'navigate', name: 'Navegação', base: 10, category: 'technical' },
        { id: 'survival', name: 'Sobrevivência', base: 10, category: 'technical' },
        { id: 'elec_repair', name: 'Conserto Elétrico', base: 10, category: 'technical' },
        { id: 'mech_repair', name: 'Conserto Mecânico', base: 10, category: 'technical' },
        { id: 'locksmith', name: 'Chaveiro', base: 1, category: 'technical' },
        { id: 'operate_machinery', name: 'Operar Maquinário', base: 1, category: 'technical' },
        { id: 'pilot', name: 'Pilotar', base: 1, category: 'technical' },
        { id: 'art_craft', name: 'Arte/Ofício', base: 5, category: 'technical', specialization: true },
        
        // ========================================
        // OUTRAS & ESPECIAIS
        // ========================================
        { id: 'credit_rating', name: 'Crédito', base: 0, category: 'special' },
        { id: 'language_own', name: 'Língua Nativa', base: 0, category: 'special', derived: 'edu' },
        { id: 'language_other', name: 'Outra Língua', base: 1, category: 'special', specialization: true },
        { id: 'cthulhu_mythos', name: 'Mythos de Cthulhu', base: 0, category: 'special', uncommon: true, readonly: true }
    ];
    
    // ========================================
    // ARMAS — CATEGORIAS COM ÍCONES
    // ========================================
    
    // ========================================
    // CATEGORIAS OFICIAIS DO INVENTÁRIO (6 CATEGORIAS)
    // ========================================
    
    var inventoryCategories = {
        medico: {
            name: 'Equipamento Médico',
            icon: '💊',
            description: 'Medicamentos, instrumentos, mobilidade, primeiros socorros',
            order: 1
        },
        viagem: {
            name: 'Viagem e Camping',
            icon: '🏕️',
            description: 'Camping, navegação, iluminação, barracas, sobrevivência',
            order: 2
        },
        ferramentas: {
            name: 'Ferramentas',
            icon: '🔧',
            description: 'Gerais, especializadas, mecânica, arrombamento',
            order: 3
        },
        investigadores: {
            name: 'Equipamentos para Investigadores',
            icon: '🔍',
            description: 'Investigação, registro, segurança, contenção, escritório',
            order: 4
        },
        municoes: {
            name: 'Munições',
            icon: '💥',
            description: 'Cartuchos, balas e municiadores',
            order: 5
        },
        armas_comuns: {
            name: 'Armas Comuns',
            icon: '🗡️',
            description: 'Armas corpo a corpo e de arremesso da era 1920',
            order: 6
        },
        pistolas: {
            name: 'Pistolas',
            icon: '🔫',
            description: 'Pistolas e revólveres da era 1920',
            order: 7
        },
        rifles: {
            name: 'Rifles',
            icon: '🎯',
            description: 'Rifles e carabinas da era 1920',
            order: 8
        },
        espingardas: {
            name: 'Espingardas',
            icon: '💣',
            description: 'Espingardas da era 1920',
            order: 9
        },
        submetralhadoras: {
            name: 'Submetralhadoras',
            icon: '🛡️',
            description: 'Submetralhadoras da era 1920',
            order: 10
        },
        metralhadoras: {
            name: 'Metralhadoras',
            icon: '💢',
            description: 'Metralhadoras da era 1920',
            order: 11
        },
        explosivos: {
            name: 'Explosivos e Armas Pesadas',
            icon: '💥',
            description: 'Explosivos e armas pesadas da era 1920',
            order: 12
        }
    };
    
    // Biblioteca de itens - dados reais organizados por categoria
    var itemsLibrary = [
        // ========================================
        // EQUIPAMENTO MÉDICO (1920) - Simplificado
        // ========================================
        { id: 'med_primeiros_socorros', name: 'Suprimentos de Primeiros Socorros', cost: '$1,00', category: 'medico' },
        { id: 'med_medicamentos', name: 'Medicamentos Básicos', cost: '25¢', category: 'medico' },
        { id: 'med_instrumentos', name: 'Instrumentos Médicos', cost: '$5,00', category: 'medico' },
        { id: 'med_ortopedicos', name: 'Acessórios Ortopédicos', cost: '$1,50', category: 'medico' },
        { id: 'med_valise', name: 'Valise Médica', cost: '$10,45', category: 'medico' },
        
        // ========================================
        // VIAGEM E CAMPING (1920) - Simplificado
        // ========================================
        { id: 'camp_cozinha', name: 'Kit de Cozinha de Campanha', cost: '$8,98', category: 'viagem' },
        { id: 'camp_luz', name: 'Fonte de Luz', cost: '$2,40', category: 'viagem' },
        { id: 'camp_ignicao', name: 'Itens de Ignição', cost: '62¢', category: 'viagem' },
        { id: 'camp_dormir', name: 'Kit de Dormir', cost: '$5,06', category: 'viagem' },
        { id: 'camp_optico', name: 'Equipamento Óptico', cost: '$8,50', category: 'viagem' },
        { id: 'camp_bussola', name: 'Bússola', cost: '$2,85', category: 'viagem' },
        { id: 'camp_corte', name: 'Ferramentas de Corte', cost: '$2,35', category: 'viagem' },
        { id: 'camp_armadilhas', name: 'Armadilhas de Caça', cost: '$5,98', category: 'viagem' },
        { id: 'camp_pesca', name: 'Equipamento de Pesca', cost: '$9,35', category: 'viagem' },
        { id: 'camp_embarcacao', name: 'Embarcação Leve', cost: '$35,20', category: 'viagem' },
        
        // ========================================
        // FERRAMENTAS (1920) - Simplificado
        // ========================================
        { id: 'ferr_gerais', name: 'Ferramentas Gerais', cost: '$14,90', category: 'ferramentas' },
        { id: 'ferr_precisao', name: 'Ferramentas de Precisão', cost: '$7,74', category: 'ferramentas' },
        { id: 'ferr_pesadas', name: 'Ferramentas Pesadas', cost: '$6,15', category: 'ferramentas' },
        { id: 'ferr_contencao', name: 'Equipamentos de Contenção', cost: '$8,60', category: 'ferramentas' },
        { id: 'ferr_macarico', name: 'Maçarico a Gasolina', cost: '$4,45', category: 'ferramentas' },
        { id: 'ferr_seguranca', name: 'Equipamento de Segurança', cost: '$3,33', category: 'ferramentas' },
        
        // ========================================
        // EQUIPAMENTOS PARA INVESTIGADORES (1920) - Simplificado
        // ========================================
        { id: 'inv_contencao', name: 'Equipamentos de Contenção', cost: '$3,35', category: 'investigadores' },
        { id: 'inv_registro', name: 'Ferramentas de Registro', cost: '$1,80', category: 'investigadores' },
        { id: 'inv_gravacao', name: 'Equipamento de Gravação', cost: '$39,95', category: 'investigadores' },
        { id: 'inv_analise', name: 'Instrumentos de Análise', cost: '$1,68', category: 'investigadores' },
        { id: 'inv_referencia', name: 'Material de Referência', cost: '$6,75', category: 'investigadores' },
        { id: 'inv_protecao', name: 'Equipamento de Proteção', cost: '$1,95', category: 'investigadores' },
        { id: 'inv_acessorios', name: 'Acessórios de Investigador', cost: '$5,95', category: 'investigadores' },
        
        // ========================================
        // MUNIÇÕES (1920)
        // ========================================
        { id: 'mun_22lr', name: '.22 Long Rifle (100)', cost: '54¢', category: 'municoes' },
        { id: 'mun_22hp', name: '.22 Ponta Oca (100)', cost: '53¢', category: 'municoes' },
        { id: 'mun_25fc', name: '.25 Fogo Circular (100)', cost: '$1,34', category: 'municoes' },
        { id: 'mun_3006', name: '.30-06 Springfield (100)', cost: '$7,63', category: 'municoes' },
        { id: 'mun_32sp', name: '.32 Special (100)', cost: '$5,95', category: 'municoes' },
        { id: 'mun_3220', name: '.32-20 Winchester (100)', cost: '$2,97', category: 'municoes' },
        { id: 'mun_38c', name: '.38 Curta (100)', cost: '$1,75', category: 'municoes' },
        { id: 'mun_3855', name: '.38-55 Winchester (100)', cost: '$6,60', category: 'municoes' },
        { id: 'mun_44hp', name: '.44 Alta Potência (100)', cost: '$4,49', category: 'municoes' },
        { id: 'mun_45auto', name: '.45 Automática (100)', cost: '$4,43', category: 'municoes' },
        { id: 'mun_cart10_25', name: 'Cartucho Cal-10 (25)', cost: '$1,00', category: 'municoes' },
        { id: 'mun_cart10_100', name: 'Cartucho Cal-10 (100)', cost: '$3,91', category: 'municoes' },
        { id: 'mun_cart12_25', name: 'Cartucho Cal-12 (25)', cost: '93¢', category: 'municoes' },
        { id: 'mun_cart12_100', name: 'Cartucho Cal-12 (100)', cost: '$3,63', category: 'municoes' },
        { id: 'mun_cart16_25', name: 'Cartucho Cal-16 (25)', cost: '86¢', category: 'municoes' },
        { id: 'mun_cart16_100', name: 'Cartucho Cal-16 (100)', cost: '$3,34', category: 'municoes' },
        { id: 'mun_cart20_25', name: 'Cartucho Cal-20 (25)', cost: '85¢', category: 'municoes' },
        { id: 'mun_cart20_100', name: 'Cartucho Cal-20 (100)', cost: '$3,30', category: 'municoes' },
        { id: 'mun_municiador', name: 'Municiador Extra', cost: '$1,90', category: 'municoes' },
        
        // ========================================
        // ARMAS COMUNS (1920) - Expansíveis - Ordem Alfabética
        // ========================================
        { id: 'arma_arco', name: 'Arco e Flecha', category: 'armas_comuns', damage: '1D6 + meio DX', skill: 'Armas de Fogo (Arcos)', range: '30 metros', base: '1', attacks: '1', ammo: '1', cost: '$7', malfunction: '97' },
        { id: 'arma_besta', name: 'Besta', category: 'armas_comuns', damage: '1D8 + 2', skill: 'Armas de Fogo (Arcos)', range: '50 metros', base: '1/2', attacks: '1', ammo: '1', cost: '$10', malfunction: '96' },
        { id: 'arma_bumerangue', name: 'Bumerangue de Guerra (Raro)', category: 'armas_comuns', damage: '1D8 + meio DX', skill: 'Arremessar', range: 'FOR/5 metros', base: '1', attacks: '1', ammo: '—', cost: '$2', malfunction: '—' },
        { id: 'arma_chicote', name: 'Chicote', category: 'armas_comuns', damage: '1D3 + meio DX', skill: 'Lutar (Chicotes)', range: '3 metros', base: '1', attacks: '1', ammo: '—', cost: '$5', malfunction: '—' },
        { id: 'arma_espada_leve', name: 'Espada Leve (Florete / Bengala-Espada)', category: 'armas_comuns', damage: '1D6 + DX', skill: 'Lutar (Espadas)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$25', malfunction: '—' },
        { id: 'arma_espada_media', name: 'Espada Média (Rapieira / Florete Pesado)', category: 'armas_comuns', damage: '1D6 + 1 + DX', skill: 'Lutar (Espadas)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$15', malfunction: '—' },
        { id: 'arma_espada_pesada', name: 'Espada Pesada (Sabre de Cavalaria)', category: 'armas_comuns', damage: '1D8 + 1 + DX', skill: 'Lutar (Espadas)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$30', malfunction: '—' },
        { id: 'arma_faca_grande', name: 'Faca, Grande', category: 'armas_comuns', damage: '1D8 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$4', malfunction: '—' },
        { id: 'arma_faca_media', name: 'Faca, Média', category: 'armas_comuns', damage: '1D4 + 2 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$2', malfunction: '—' },
        { id: 'arma_faca_pequena', name: 'Faca, Pequena', category: 'armas_comuns', damage: '1D4 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$2', malfunction: '—' },
        { id: 'arma_garrote', name: 'Garrote', category: 'armas_comuns', damage: '1D6 + DX', skill: 'Lutar (Garrotes)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$0,50', malfunction: '—' },
        { id: 'arma_lanca_arremesso', name: 'Lança Arremessada (Raro)', category: 'armas_comuns', damage: '1D8 + meio DX', skill: 'Arremessar', range: 'FOR/5 metros', base: '1', attacks: '1', ammo: '—', cost: '$1', malfunction: '—' },
        { id: 'arma_lanca_cavalaria', name: 'Lança (Cavalaria)', category: 'armas_comuns', damage: '1D8 + 1', skill: 'Lutar (Lanças)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$25', malfunction: '—' },
        { id: 'arma_machadinha', name: 'Machadinha / Foicinha', category: 'armas_comuns', damage: '1D6 + 1 + DX', skill: 'Lutar (Machados)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$3', malfunction: '—' },
        { id: 'arma_machado_lenhador', name: 'Machado de Lenhador', category: 'armas_comuns', damage: '1D8 + 2 + DX', skill: 'Lutar (Machados)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$5', malfunction: '—' },
        { id: 'arma_nunchaku', name: 'Nunchaku', category: 'armas_comuns', damage: '1D8 + DX', skill: 'Lutar (Manguais)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$1', malfunction: '—' },
        { id: 'arma_pedra', name: 'Pedra Arremessada', category: 'armas_comuns', damage: '1D4 + meio DX', skill: 'Arremessar', range: 'FOR/5 metros', base: '1', attacks: '1', ammo: '—', cost: '—', malfunction: '—' },
        { id: 'arma_porrete_grande', name: 'Porrete Grande (Baseball / Críquete)', category: 'armas_comuns', damage: '1D8 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$3', malfunction: '—' },
        { id: 'arma_porrete_medio', name: 'Porrete Médio (Cassetete)', category: 'armas_comuns', damage: '1D8 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$2', malfunction: '—' },
        { id: 'arma_porrete_pequeno', name: 'Porrete Pequeno (Bastão Extensível)', category: 'armas_comuns', damage: '1D6 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$3', malfunction: '—' },
        { id: 'arma_shuriken', name: 'Shuriken', category: 'armas_comuns', damage: '1D3 + meio DX', skill: 'Arremessar', range: 'FOR/5 metros', base: '2', attacks: 'Uso Único', ammo: '—', cost: '$0,50', malfunction: '100' },
        { id: 'arma_soqueira', name: 'Soqueira', category: 'armas_comuns', damage: '1D3 + 1 + DX', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$1', malfunction: '—' },
        { id: 'arma_spray_pimenta', name: 'Spray de Pimenta', category: 'armas_comuns', damage: 'Atordoar', skill: 'Lutar (Briga)', range: '2 metros', base: '1', attacks: '1', ammo: '25 jatos', cost: '—', malfunction: '—' },
        { id: 'arma_tocha', name: 'Tocha Acesa', category: 'armas_comuns', damage: '1D6 + queimar', skill: 'Lutar (Briga)', range: 'Toque', base: '1', attacks: '1', ammo: '—', cost: '$0,05', malfunction: '—' },
        
        // ========================================
        // PISTOLAS (1920) - Ordem Alfabética
        // ========================================
        { id: 'pist_22_curta', name: '.22 Curta Automática', category: 'pistolas', damage: '1D6', skill: 'Armas de Fogo (Pistolas)', range: '10 metros', base: '1', attacks: '(3)', ammo: '6', cost: '$25', malfunction: '100' },
        { id: 'pist_25_derringer', name: '.25 Derringer (1C)', category: 'pistolas', damage: '1D6', skill: 'Armas de Fogo (Pistolas)', range: '3 metros', base: '1', attacks: '1', ammo: '1', cost: '$12', malfunction: '100' },
        { id: 'pist_32_auto', name: '.32 Automática ou 7.65mm', category: 'pistolas', damage: '1D8', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '8', cost: '$20', malfunction: '99' },
        { id: 'pist_38_auto', name: '.38 Automática', category: 'pistolas', damage: '1D10', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '8', cost: '$30', malfunction: '99' },
        { id: 'pist_45_auto', name: '.45 Automática', category: 'pistolas', damage: '1D10+2', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '7', cost: '$40', malfunction: '100' },
        { id: 'pist_luger', name: 'Luger Modelo P08', category: 'pistolas', damage: '1D10', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '8', cost: '$75', malfunction: '99' },
        { id: 'pist_pederneira', name: 'Pederneira', category: 'pistolas', damage: '1D6+1', skill: 'Armas de Fogo (Pistolas)', range: '10 metros', base: '1/4', attacks: '1', ammo: '1', cost: '$30', malfunction: '95' },
        { id: 'pist_rev_32', name: 'Revólver .32 ou 7.65mm', category: 'pistolas', damage: '1D8', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '6', cost: '$15', malfunction: '100' },
        { id: 'pist_rev_38', name: 'Revólver .38 ou 9mm', category: 'pistolas', damage: '1D10', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '6', cost: '$25', malfunction: '100' },
        { id: 'pist_rev_41', name: 'Revólver .41', category: 'pistolas', damage: '1D10', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '8', cost: '$30', malfunction: '100' },
        { id: 'pist_rev_45', name: 'Revólver .45', category: 'pistolas', damage: '1D10+2', skill: 'Armas de Fogo (Pistolas)', range: '15 metros', base: '1', attacks: '(3)', ammo: '6', cost: '$30', malfunction: '100' },
        
        // ========================================
        // RIFLES (1920) - Ordem Alfabética
        // ========================================
        { id: 'rifle_carabina_30', name: 'Carabina de Alavanca .30', category: 'rifles', damage: '2D6', skill: 'Armas de Fogo (Rifles)', range: '50 metros', base: '1', attacks: '6', ammo: '6', cost: '$19', malfunction: '98' },
        { id: 'rifle_lee_enfield', name: 'Lee-Enfield .303', category: 'rifles', damage: '2D6 + 4', skill: 'Armas de Fogo (Rifles)', range: '110 metros', base: '1', attacks: '10', ammo: '10', cost: '$50', malfunction: '100' },
        { id: 'rifle_ar_moran', name: 'Rifle de Ar do Coronel Moran', category: 'rifles', damage: '2D6 + 1', skill: 'Armas de Fogo (Rifles)', range: '20 metros', base: '1/3', attacks: '1', ammo: '1', cost: '$200', malfunction: '88' },
        { id: 'rifle_elefantes', name: 'Rifle de Elefantes (2C)', category: 'rifles', damage: '3D6 + 4', skill: 'Armas de Fogo (Rifles)', range: '100 metros', base: '1 ou 2', attacks: '2', ammo: '2', cost: '$400', malfunction: '100' },
        { id: 'rifle_ferrolho_22', name: 'Rifle de Ferrolho .22', category: 'rifles', damage: '1D6+1', skill: 'Armas de Fogo (Rifles)', range: '30 metros', base: '1', attacks: '6', ammo: '6', cost: '$13', malfunction: '99' },
        { id: 'rifle_ferrolho_3006', name: 'Rifle de Ferrolho .30-06', category: 'rifles', damage: '2D6 + 4', skill: 'Armas de Fogo (Rifles)', range: '110 metros', base: '1', attacks: '5', ammo: '5', cost: '$75', malfunction: '100' },
        { id: 'rifle_martini', name: 'Rifle Martini-Henry .45', category: 'rifles', damage: '1D8 + 1D6 + 3', skill: 'Armas de Fogo (Rifles)', range: '80 metros', base: '1/3', attacks: '1', ammo: '1', cost: '$20', malfunction: '100' },
        { id: 'rifle_mosquete', name: 'Rifle Mosquete .58 Springfield', category: 'rifles', damage: '1D10+4', skill: 'Armas de Fogo (Rifles)', range: '60 metros', base: '1/4', attacks: '1', ammo: '1', cost: '$25', malfunction: '95' },
        
        // ========================================
        // ESPINGARDAS (1920) - Ordem Alfabética
        // ========================================
        { id: 'esp_cal10', name: 'Espingarda Calibre 10 (2C)', category: 'espingardas', damage: '4D6+2 / 2D6+1 / 1D4', skill: 'Armas de Fogo (Espingardas)', range: '10 / 20 / 50 metros', base: '1 ou 2', attacks: '2', ammo: '2', cost: 'Rara', malfunction: '100' },
        { id: 'esp_cal12', name: 'Espingarda Calibre 12 (2C)', category: 'espingardas', damage: '4D6 / 2D6 / 1D6', skill: 'Armas de Fogo (Espingardas)', range: '10 / 20 / 50 metros', base: '1 ou 2', attacks: '2', ammo: '2', cost: '$40', malfunction: '100' },
        { id: 'esp_cal12_serrada', name: 'Espingarda Calibre 12 (2C Serrada)', category: 'espingardas', damage: '4D6 / 1D6', skill: 'Armas de Fogo (Espingardas)', range: '5 / 10 metros', base: '1 ou 2', attacks: '2', ammo: '2', cost: 'N/D', malfunction: '100' },
        { id: 'esp_cal16', name: 'Espingarda Calibre 16 (2C)', category: 'espingardas', damage: '2D6+2 / 1D6+1 / 1D4', skill: 'Armas de Fogo (Espingardas)', range: '10 / 20 / 50 metros', base: '1 ou 2', attacks: '2', ammo: '2', cost: '$40', malfunction: '100' },
        { id: 'esp_cal20', name: 'Espingarda Calibre 20 (2C)', category: 'espingardas', damage: '2D6 / 1D6 / 1D3', skill: 'Armas de Fogo (Espingardas)', range: '10 / 20 / 50 metros', base: '1 ou 2', attacks: '2', ammo: '2', cost: '$35', malfunction: '100' },
        
        // ========================================
        // SUBMETRALHADORAS (1920) - Ordem Alfabética
        // ========================================
        { id: 'smt_bergmann', name: 'Bergmann MP18 / MP28', category: 'submetralhadoras', damage: '1D10', skill: 'Armas de Fogo (SMT)', range: '20 metros', base: '1', attacks: '(2) ou modo automático', ammo: '20 / 30 / 32', cost: '$1.000', malfunction: '96' },
        { id: 'smt_thompson', name: 'Thompson', category: 'submetralhadoras', damage: '1D10 + 2', skill: 'Armas de Fogo (SMT)', range: '20 metros', base: '1 ou modo automático', attacks: '1 ou automático', ammo: '20 / 30 / 50', cost: '$200+', malfunction: '96' },
        
        // ========================================
        // METRALHADORAS (1920) - Ordem Alfabética
        // ========================================
        { id: 'mt_bren', name: 'Bren Gun', category: 'metralhadoras', damage: '2D6 + 4', skill: 'Armas de Fogo (MT)', range: '110 metros', base: '1 ou modo automático', attacks: '1 ou modo automático', ammo: '30 / 100', cost: '$3.000', malfunction: '96' },
        { id: 'mt_bar', name: 'Browning Automatic Rifle M1918', category: 'metralhadoras', damage: '2D6 + 4', skill: 'Armas de Fogo (MT)', range: '90 metros', base: '1', attacks: '(2) ou modo automático', ammo: '20', cost: '$800', malfunction: '100' },
        { id: 'mt_browning_m1917', name: 'Browning M1917A1 .30', category: 'metralhadoras', damage: '2D6 + 4', skill: 'Armas de Fogo (MT)', range: '150 metros', base: 'Modo automático', attacks: 'Modo automático', ammo: '250', cost: '$3.000', malfunction: '96' },
        { id: 'mt_gatling', name: 'Gatling Gun – Modelo 1882', category: 'metralhadoras', damage: '2D6 + 4', skill: 'Armas de Fogo (MT)', range: '100 metros', base: 'Modo automático', attacks: 'Modo automático', ammo: '200', cost: '$2.000', malfunction: '96' },
        { id: 'mt_lewis', name: 'Lewis Gun Mark I', category: 'metralhadoras', damage: '2D6 + 4', skill: 'Armas de Fogo (MT)', range: '110 metros', base: 'Modo automático', attacks: 'Modo automático', ammo: '47 / 97', cost: '$3.000', malfunction: '96' },
        { id: 'mt_vickers', name: 'Metralhadora Vickers .303', category: 'metralhadoras', damage: '2D6 + 4', skill: 'Armas de Fogo (MT)', range: '110 metros', base: 'Modo automático', attacks: 'Modo automático', ammo: '250', cost: 'N/D', malfunction: '99' },
        
        // ========================================
        // EXPLOSIVOS E ARMAS PESADAS (1920) - Ordem Alfabética
        // ========================================
        { id: 'exp_dinamite', name: 'Banana de Dinamite', category: 'explosivos', damage: '4D10 / 3 metros', skill: 'Arremessar', range: 'FOR / 5 em metros', base: '1/2', attacks: 'Uso único', ammo: '—', cost: '$2', malfunction: '99' },
        { id: 'exp_bomba_tubo', name: 'Bomba Tubo', category: 'explosivos', damage: '1D10 / 3 metros', skill: 'Demolições', range: 'No local', base: 'No local', attacks: 'Um uso', ammo: '—', cost: 'N/D', malfunction: '95' },
        { id: 'exp_canhao', name: 'Canhão de Artilharia 75mm', category: 'explosivos', damage: '10D10 / 2 metros', skill: 'Artilharia', range: '500 metros', base: '1/4', attacks: '1', ammo: 'Separado', cost: '$1.500', malfunction: '99' },
        { id: 'exp_coquetel', name: 'Coquetel Molotov', category: 'explosivos', damage: '2D6 + queimar', skill: 'Arremessar', range: 'FOR / 5 em metros', base: '1/2', attacks: 'Uso único', ammo: '—', cost: 'N/D', malfunction: '95' },
        { id: 'exp_detonador', name: 'Detonador', category: 'explosivos', damage: '2D10 / 1 metro', skill: 'Consertos Elétricos', range: 'N/D', base: 'N/D', attacks: 'Um uso', ammo: '—', cost: '$1', malfunction: '100' },
        { id: 'exp_granada', name: 'Granada de Mão', category: 'explosivos', damage: '4D10 / 3 metros', skill: 'Arremessar', range: 'FOR / 5 em metros', base: '1/2', attacks: 'Uso único', ammo: '—', cost: 'N/D', malfunction: '99' },
        { id: 'exp_lancachamas', name: 'Lança-Chamas', category: 'explosivos', damage: '2D6 + queimar', skill: 'Armas de Fogo (Lança-chamas)', range: '25 metros', base: '1', attacks: 'Pelo menos 10', ammo: 'Pelo menos 10', cost: 'N/D', malfunction: '93' },
        { id: 'exp_mina', name: 'Mina Antipessoal', category: 'explosivos', damage: '4D10 / 5 metros', skill: 'Demolições', range: 'No local', base: 'No local', attacks: 'Uso único', ammo: '—', cost: 'N/D', malfunction: '99' },
        { id: 'exp_pistola_sinalizadora', name: 'Pistola Sinalizadora', category: 'explosivos', damage: '1D10 + 1D3 + queimar', skill: 'Armas de Fogo (PST)', range: '10 metros', base: '1/2', attacks: '1', ammo: '1', cost: '$15', malfunction: '100' }
    ];
    
    // ========================================
    // FUNÇÕES AUXILIARES
    // ========================================
    
    function getSkillBase(skillId, attributes) {
        attributes = attributes || {};
        var skill = null;
        for (var i = 0; i < baseSkills.length; i++) {
            if (baseSkills[i].id === skillId) {
                skill = baseSkills[i];
                break;
            }
        }
        if (!skill) return 0;
        
        if (skill.derived) {
            if (skill.derived === 'dex/2') {
                return Math.floor((attributes.dex || 0) / 2);
            } else if (skill.derived === 'edu') {
                return attributes.edu || 0;
            }
        }
        return skill.base;
    }
    
    function getCombatSkills() {
        return baseSkills.filter(function(s) { return s.combat; });
    }
    
    function searchItems(filter) {
        filter = filter || {};
        var results = itemsLibrary;
        
        // Filtrar por categoria
        if (filter.category) {
            results = results.filter(function(item) {
                return item.category === filter.category;
            });
        }
        
        // Filtrar por texto
        if (filter.query) {
            var q = filter.query.toLowerCase();
            results = results.filter(function(item) {
                return item.name.toLowerCase().indexOf(q) !== -1 ||
                       (item.description && item.description.toLowerCase().indexOf(q) !== -1);
            });
        }
        return results;
    }
    
    function getItemsByCategory(categoryId) {
        return itemsLibrary.filter(function(item) {
            return item.category === categoryId;
        });
    }
    
    function getItemById(id) {
        for (var i = 0; i < itemsLibrary.length; i++) {
            if (itemsLibrary[i].id === id) return itemsLibrary[i];
        }
        return null;
    }
    
    function getSkillById(id) {
        for (var i = 0; i < baseSkills.length; i++) {
            if (baseSkills[i].id === id) return baseSkills[i];
        }
        return null;
    }
    
    // ========================================
    // OCUPAÇÕES — CALL OF CTHULHU 7ª EDIÇÃO
    // ========================================
    
    // Constantes para perícias interpessoais
    var INTERPERSONAL_SKILLS = ['charm', 'intimidate', 'fast_talk', 'persuade'];
    
    var occupations = [
        {
            id: 'advogado',
            name: 'Advogado',
            skills: [
                { type: 'fixed', id: 'accounting' },
                { type: 'fixed', id: 'law' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'library_use' },
                { type: 'choice', count: 2, from: INTERPERSONAL_SKILLS, label: 'Duas perícias interpessoais' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 30,
            creditMax: 80,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'andarilho',
            name: 'Andarilho',
            skills: [
                { type: 'fixed', id: 'climb' },
                { type: 'fixed', id: 'listen' },
                { type: 'fixed', id: 'stealth' },
                { type: 'fixed', id: 'navigate' },
                { type: 'fixed', id: 'jump' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 0,
            creditMax: 5,
            formula: { type: 'choice', base: 'EDU*2', options: ['APP*2', 'DEX*2', 'STR*2'], label: 'EDU×2 + (APA×2 ou DES×2 ou FOR×2)' }
        },
        {
            id: 'antiquario',
            name: 'Antiquário',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'qualquer' },
                { type: 'fixed', id: 'appraise' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'history' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'library_use' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 30,
            creditMax: 70,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'artista',
            name: 'Artista',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'qualquer' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'choice', count: 1, from: ['history', 'natural_world'], label: 'História ou Mundo Natural' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'psychology' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 9,
            creditMax: 50,
            formula: { type: 'choice', base: 'EDU*2', options: ['POW*2', 'DEX*2'], label: 'EDU×2 + (POD×2 ou DES×2)' }
        },
        {
            id: 'atleta',
            name: 'Atleta',
            skills: [
                { type: 'fixed', id: 'throw' },
                { type: 'fixed', id: 'ride' },
                { type: 'fixed', id: 'climb' },
                { type: 'fixed', id: 'fighting_brawl' },
                { type: 'fixed', id: 'swim' },
                { type: 'fixed', id: 'jump' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 70,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'bibliotecario',
            name: 'Bibliotecário',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'accounting' },
                { type: 'fixed', id: 'language_own' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'library_use' },
                { type: 'any', count: 4, label: 'Quatro outras perícias' }
            ],
            creditMin: 9,
            creditMax: 35,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'clero',
            name: 'Clero (Membro do)',
            skills: [
                { type: 'fixed', id: 'accounting' },
                { type: 'fixed', id: 'listen' },
                { type: 'fixed', id: 'history' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'library_use' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 60,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'cozinheiro',
            name: 'Cozinheiro',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Culinária' },
                { type: 'fixed', id: 'appraise' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'natural_world' },
                { type: 'fixed', id: 'first_aid' },
                { type: 'fixed', id: 'survival' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 40,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'criminoso',
            name: 'Criminoso',
            skills: [
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'stealth' },
                { type: 'fixed', id: 'psychology' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'choice', count: 4, from: ['firearms_handgun', 'appraise', 'locksmith', 'mech_repair', 'disguise', 'fighting_brawl', 'sleight_hand'], label: 'Quatro entre lista específica' }
            ],
            creditMin: 5,
            creditMax: 65,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'detetive_particular',
            name: 'Detetive Particular',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Fotografia' },
                { type: 'fixed', id: 'law' },
                { type: 'fixed', id: 'disguise' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'library_use' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'diletante',
            name: 'Diletante',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'firearms_handgun' },
                { type: 'fixed', id: 'art_craft', specialization: 'qualquer' },
                { type: 'fixed', id: 'ride' },
                { type: 'fixed', id: 'language_other' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 3, label: 'Três outras perícias' }
            ],
            creditMin: 50,
            creditMax: 99,
            formula: { type: 'simple', calculation: 'EDU*2+APP*2' }
        },
        {
            id: 'engenheiro',
            name: 'Engenheiro',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Desenho Técnico' },
                { type: 'fixed', id: 'elec_repair' },
                { type: 'fixed', id: 'science_physics' },
                { type: 'fixed', id: 'mech_repair' },
                { type: 'fixed', id: 'operate_machinery' },
                { type: 'fixed', id: 'library_use' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 30,
            creditMax: 60,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'escritor',
            name: 'Escritor',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Literatura' },
                { type: 'fixed', id: 'history' },
                { type: 'fixed', id: 'language_own' },
                { type: 'choice', count: 1, from: ['natural_world', 'occult'], label: 'Mundo Natural ou Ocultismo' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'library_use' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'fanatico',
            name: 'Fanático',
            skills: [
                { type: 'fixed', id: 'stealth' },
                { type: 'fixed', id: 'history' },
                { type: 'fixed', id: 'psychology' },
                { type: 'choice', count: 2, from: INTERPERSONAL_SKILLS, label: 'Duas perícias interpessoais' },
                { type: 'any', count: 3, label: 'Três outras perícias' }
            ],
            creditMin: 0,
            creditMax: 30,
            formula: { type: 'choice', base: 'EDU*2', options: ['APP*2', 'POW*2'], label: 'EDU×2 + (APA×2 ou POD×2)' }
        },
        {
            id: 'fazendeiro',
            name: 'Fazendeiro',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Trabalhos de Fazenda' },
                { type: 'fixed', id: 'mech_repair' },
                { type: 'choice', count: 1, from: ['drive_auto'], label: 'Dirigir Automóveis (ou Carroça)' },
                { type: 'fixed', id: 'natural_world' },
                { type: 'fixed', id: 'operate_machinery' },
                { type: 'fixed', id: 'track' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'hacker',
            name: 'Hacker',
            modern: true,
            skills: [
                { type: 'fixed', id: 'elec_repair' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'library_use' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 10,
            creditMax: 70,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'investigador_policia',
            name: 'Investigador de Polícia',
            lovecraftian: true,
            skills: [
                { type: 'choice', count: 1, from: ['art_craft', 'disguise'], label: 'Arte/Ofício (Atuar) ou Disfarce' },
                { type: 'fixed', id: 'firearms_handgun' },
                { type: 'fixed', id: 'law' },
                { type: 'fixed', id: 'listen' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 20,
            creditMax: 50,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'jornalista',
            name: 'Jornalista',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Arte ou Fotografia' },
                { type: 'fixed', id: 'history' },
                { type: 'fixed', id: 'language_own' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'library_use' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'medico',
            name: 'Médico',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'science_biology' },
                { type: 'fixed', id: 'medicine' },
                { type: 'fixed', id: 'language_other', specialization: 'Latim' },
                { type: 'fixed', id: 'first_aid' },
                { type: 'fixed', id: 'psychology' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 30,
            creditMax: 80,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'missionario',
            name: 'Missionário',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'qualquer' },
                { type: 'fixed', id: 'mech_repair' },
                { type: 'fixed', id: 'medicine' },
                { type: 'fixed', id: 'natural_world' },
                { type: 'fixed', id: 'first_aid' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 0,
            creditMax: 30,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'musico',
            name: 'Músico',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Instrumento' },
                { type: 'fixed', id: 'listen' },
                { type: 'fixed', id: 'psychology' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'any', count: 4, label: 'Quatro outras perícias' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'POW*2'], label: 'EDU×2 + (DES×2 ou POD×2)' }
        },
        {
            id: 'oficial_policia',
            name: 'Oficial de Polícia',
            skills: [
                { type: 'fixed', id: 'firearms_handgun' },
                { type: 'fixed', id: 'law' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'fighting_brawl' },
                { type: 'fixed', id: 'first_aid' },
                { type: 'fixed', id: 'psychology' },
                { type: 'choice', count: 1, from: INTERPERSONAL_SKILLS, label: 'Uma perícia interpessoal' },
                { type: 'choice', count: 1, from: ['ride', 'drive_auto'], label: 'Cavalgar ou Dirigir Automóveis' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'oficial_militar',
            name: 'Oficial Militar',
            skills: [
                { type: 'fixed', id: 'firearms_handgun' },
                { type: 'fixed', id: 'accounting' },
                { type: 'fixed', id: 'navigate' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'survival' },
                { type: 'choice', count: 2, from: INTERPERSONAL_SKILLS, label: 'Duas perícias interpessoais' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 20,
            creditMax: 70,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'parapsicologo',
            name: 'Parapsicólogo',
            skills: [
                { type: 'fixed', id: 'anthropology' },
                { type: 'fixed', id: 'art_craft', specialization: 'Fotografia' },
                { type: 'fixed', id: 'history' },
                { type: 'fixed', id: 'library_use' },
                { type: 'fixed', id: 'occult' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'psychology' },
                { type: 'any', count: 1, label: 'Uma outra perícia' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'piloto',
            name: 'Piloto',
            skills: [
                { type: 'fixed', id: 'elec_repair' },
                { type: 'fixed', id: 'mech_repair' },
                { type: 'fixed', id: 'navigate' },
                { type: 'fixed', id: 'operate_machinery' },
                { type: 'fixed', id: 'pilot' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 20,
            creditMax: 70,
            formula: { type: 'simple', calculation: 'EDU*2+DEX*2' }
        },
        {
            id: 'professor',
            name: 'Professor',
            lovecraftian: true,
            skills: [
                { type: 'fixed', id: 'language_own' },
                { type: 'fixed', id: 'language_other' },
                { type: 'fixed', id: 'psychology' },
                { type: 'fixed', id: 'library_use' },
                { type: 'any', count: 4, label: 'Quatro outras perícias' }
            ],
            creditMin: 20,
            creditMax: 70,
            formula: { type: 'simple', calculation: 'EDU*4' }
        },
        {
            id: 'profissional_entretenimento',
            name: 'Profissional de Entretenimento',
            skills: [
                { type: 'fixed', id: 'art_craft', specialization: 'Atuar' },
                { type: 'fixed', id: 'disguise' },
                { type: 'fixed', id: 'listen' },
                { type: 'fixed', id: 'psychology' },
                { type: 'choice', count: 2, from: INTERPERSONAL_SKILLS, label: 'Duas perícias interpessoais' },
                { type: 'any', count: 2, label: 'Duas outras perícias' }
            ],
            creditMin: 9,
            creditMax: 70,
            formula: { type: 'simple', calculation: 'EDU*2+APP*2' }
        },
        {
            id: 'soldado',
            name: 'Soldado',
            skills: [
                { type: 'fixed', id: 'firearms_handgun' },
                { type: 'choice', count: 1, from: ['climb', 'swim'], label: 'Escalar ou Natação' },
                { type: 'fixed', id: 'dodge' },
                { type: 'fixed', id: 'stealth' },
                { type: 'fixed', id: 'fighting_brawl' },
                { type: 'fixed', id: 'survival' },
                { type: 'choice', count: 2, from: ['mech_repair', 'language_other', 'first_aid'], label: 'Duas entre: Consertos Mecânicos, Outra Língua ou Primeiros Socorros' }
            ],
            creditMin: 9,
            creditMax: 30,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        },
        {
            id: 'tribal',
            name: 'Tribal',
            skills: [
                { type: 'choice', count: 1, from: ['throw', 'fighting_brawl'], label: 'Arremessar ou Lutar' },
                { type: 'fixed', id: 'spot_hidden' },
                { type: 'fixed', id: 'climb' },
                { type: 'fixed', id: 'listen' },
                { type: 'fixed', id: 'natural_world' },
                { type: 'fixed', id: 'swim' },
                { type: 'fixed', id: 'occult' },
                { type: 'fixed', id: 'survival' }
            ],
            creditMin: 0,
            creditMax: 15,
            formula: { type: 'choice', base: 'EDU*2', options: ['DEX*2', 'STR*2'], label: 'EDU×2 + (DES×2 ou FOR×2)' }
        }
    ];
    
    function getOccupationById(id) {
        for (var i = 0; i < occupations.length; i++) {
            if (occupations[i].id === id) return occupations[i];
        }
        return null;
    }
    
    function getAllOccupations() {
        return occupations.slice().sort(function(a, b) {
            return a.name.localeCompare(b.name, 'pt-BR');
        });
    }
    
    function calculateOccupationPoints(occupation, attributes) {
        if (!occupation || !attributes) return 0;
        
        var formula = occupation.formula;
        var attrMap = {
            'EDU': attributes.edu || 0,
            'INT': attributes.int || 0,
            'STR': attributes.str || 0,
            'DEX': attributes.dex || 0,
            'POW': attributes.pow || 0,
            'APP': attributes.app || 0,
            'CON': attributes.con || 0,
            'SIZ': attributes.siz || 0
        };
        
        function evalFormula(expr) {
            // Parse simples: EDU*4, EDU*2+APP*2, etc.
            var result = 0;
            var parts = expr.split('+');
            for (var i = 0; i < parts.length; i++) {
                var part = parts[i].trim();
                var match = part.match(/([A-Z]+)\*(\d+)/);
                if (match) {
                    var attr = attrMap[match[1]] || 0;
                    var mult = parseInt(match[2], 10);
                    result += attr * mult;
                }
            }
            return result;
        }
        
        if (formula.type === 'simple') {
            return evalFormula(formula.calculation);
        } else if (formula.type === 'choice') {
            // Retorna o base + o maior valor possível das opções
            var base = evalFormula(formula.base);
            var maxOption = 0;
            for (var i = 0; i < formula.options.length; i++) {
                var optVal = evalFormula(formula.options[i]);
                if (optVal > maxOption) maxOption = optVal;
            }
            return base + maxOption;
        }
        
        return 0;
    }
    
    /**
     * Retorna os IDs das perícias ocupacionais efetivas.
     * @param {Object} occupation - Objeto da ocupação
     * @param {Object} choices - Escolhas do jogador { choiceSelections: [], anySelections: [] }
     * @returns {Array} Lista de IDs de perícias que são efetivamente ocupacionais
     */
    function getOccupationSkillIds(occupation, choices) {
        if (!occupation) return [];
        var ids = [];
        choices = choices || {};
        var choiceSelections = choices.choiceSelections || [];
        var anySelections = choices.anySelections || [];
        
        for (var i = 0; i < occupation.skills.length; i++) {
            var skill = occupation.skills[i];
            if (skill.type === 'fixed' && skill.id) {
                // Perícias fixas são sempre incluídas
                if (ids.indexOf(skill.id) === -1) {
                    ids.push(skill.id);
                }
            }
            // Perícias 'choice' e 'any' NÃO são automaticamente incluídas
            // Serão adicionadas apenas se o jogador tiver escolhido
        }
        
        // Adicionar perícias escolhidas pelo jogador (choice)
        for (var j = 0; j < choiceSelections.length; j++) {
            if (ids.indexOf(choiceSelections[j]) === -1) {
                ids.push(choiceSelections[j]);
            }
        }
        
        // Adicionar perícias livres escolhidas pelo jogador (any)
        for (var k = 0; k < anySelections.length; k++) {
            if (ids.indexOf(anySelections[k]) === -1) {
                ids.push(anySelections[k]);
            }
        }
        
        return ids;
    }
    
    /**
     * Retorna informações sobre as escolhas pendentes de uma ocupação.
     * @param {Object} occupation - Objeto da ocupação
     * @returns {Object} { hasChoices, choiceSlots: [...], anySlots: [...] }
     */
    function getOccupationPendingChoices(occupation) {
        if (!occupation) return { hasChoices: false, choiceSlots: [], anySlots: [] };
        
        var choiceSlots = [];
        var anySlots = [];
        
        for (var i = 0; i < occupation.skills.length; i++) {
            var skill = occupation.skills[i];
            if (skill.type === 'choice') {
                choiceSlots.push({
                    index: i,
                    count: skill.count || 1,
                    from: skill.from || [],
                    label: skill.label || 'Escolha uma perícia'
                });
            } else if (skill.type === 'any') {
                anySlots.push({
                    index: i,
                    count: skill.count || 1,
                    label: skill.label || 'Escolha uma perícia'
                });
            }
        }
        
        return {
            hasChoices: choiceSlots.length > 0 || anySlots.length > 0,
            choiceSlots: choiceSlots,
            anySlots: anySlots
        };
    }
    
    // ========================================
    // API PÚBLICA
    // ========================================
    
    return {
        // Perícias
        skillCategories: skillCategories,
        baseSkills: baseSkills,
        
        // Inventário - 11 categorias oficiais
        inventoryCategories: inventoryCategories,
        itemsLibrary: itemsLibrary,
        
        // Ocupações
        occupations: occupations,
        getOccupationById: getOccupationById,
        getAllOccupations: getAllOccupations,
        calculateOccupationPoints: calculateOccupationPoints,
        getOccupationSkillIds: getOccupationSkillIds,
        getOccupationPendingChoices: getOccupationPendingChoices,
        
        // Funções auxiliares
        getSkillBase: getSkillBase,
        getCombatSkills: getCombatSkills,
        searchItems: searchItems,
        getItemsByCategory: getItemsByCategory,
        getItemById: getItemById,
        getSkillById: getSkillById
    };
})();
