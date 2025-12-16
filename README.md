# 🐙 Call of Cthulhu - Ficha de Investigador Digital

Site de fichas digitais para **Call of Cthulhu (7ª Edição)**, 100% estático, sem servidor, funcionando offline.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

## 📋 Características

- ✅ **100% Front-end Estático** - Funciona abrindo `index.html` diretamente
- ✅ **Sem Backend** - Zero servidor, zero Node.js, zero build
- ✅ **Funciona Offline** - Todos os dados salvos localmente
- ✅ **Compatível com GitHub Pages** - Hospede gratuitamente
- ✅ **Cálculos Automáticos** - Valores derivados calculados automaticamente
- ✅ **Persistência Local** - Dados salvos no navegador (localStorage)
- ✅ **Interface Temática** - Design lovecraftiano escuro

## 🚀 Como Usar

### Localmente
1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` no navegador
3. Pronto! Comece a criar seu investigador

### GitHub Pages
1. Faça fork deste repositório
2. Vá em Settings > Pages
3. Selecione a branch `main` e clique em Save
4. Acesse em `https://seu-usuario.github.io/cthulhuWeb`

## 📁 Estrutura do Projeto

```
cthulhuWeb/
├── index.html              # Página principal (SPA)
├── README.md               # Este arquivo
├── css/
│   ├── theme.css          # Variáveis e tema
│   ├── main.css           # Estilos gerais
│   ├── navbar.css         # Estilos da navegação
│   └── pages.css          # Estilos das páginas
├── js/
│   ├── app.js             # Inicialização
│   ├── router.js          # Navegação SPA
│   ├── storage.js         # Persistência (localStorage)
│   ├── calculator.js      # Cálculos do sistema
│   ├── components/
│   │   ├── modal.js       # Sistema de modais
│   │   └── navbar.js      # Funcionalidades da navbar
│   ├── pages/
│   │   ├── personagem.js  # Dados narrativos
│   │   ├── pericias.js    # Atributos e perícias
│   │   ├── inventario.js  # Itens e armas
│   │   └── combate.js     # Estatísticas de combate
│   └── data/
│       ├── pericias.js    # Lista de perícias
│       ├── armas.js       # Biblioteca de armas
│       └── itens.js       # Biblioteca de itens
└── assets/
    └── icons/             # Ícones (se necessário)
```

## 📖 Páginas

### 1. Personagem
Dados narrativos do investigador:
- Nome, Ocupação, Idade, Sexo
- Residência, Local de Nascimento
- Aparência, História Pessoal
- Ideologia/Crenças, Pessoas Importantes
- Locais Significativos, Pertences Queridos
- Traços de Personalidade
- Fobias e Manias

### 2. Perícias
Mecânica do sistema:
- **Atributos**: FOR, CON, TAM, DES, INT, POD, EDU, APA
- **Valores Derivados**: PV, PM, Sanidade, Sorte, Movimento, BD, Build, Esquiva
- **Distribuição de Pontos**: Ocupação (EDU×4) e Hobby (INT×2)
- **Lista de Perícias**: Com Regular, Difícil (½) e Extremo (⅕)
- **Perícias Personalizadas**: Adicione suas próprias

### 3. Inventário
Equipamentos e recursos:
- **Finanças**: Crédito e Dinheiro
- **Biblioteca de Itens**: +70 itens pesquisáveis
- **Biblioteca de Armas**: +30 armas com estatísticas
- **Itens Personalizados**: Adicione itens únicos

### 4. Combate
Referência rápida:
- Estatísticas de combate (PV, BD, Build, Esquiva)
- Tabela de armas equipadas com valores de teste
- Detalhes expandidos de cada arma
- Calculadora de dano com suporte a BD

## 🎲 Cálculos Automáticos

O sistema calcula automaticamente:

| Valor | Fórmula |
|-------|---------|
| Pontos de Vida | (CON + TAM) ÷ 10 |
| Pontos de Magia | POD ÷ 5 |
| Sanidade Inicial | POD |
| Sanidade Máxima | 99 - Mythos Cthulhu |
| Movimento | Baseado em DES, FOR e TAM |
| Bônus de Dano | Baseado em FOR + TAM |
| Build | Baseado em FOR + TAM |
| Esquiva | DES ÷ 2 |
| Pontos de Ocupação | EDU × 4 |
| Pontos de Hobby | INT × 2 |

## 💾 Persistência de Dados

- **Auto-save**: Campos são salvos automaticamente ao editar
- **Backup periódico**: A cada 30 segundos
- **Exportar**: Baixe sua ficha como arquivo `.json`
- **Importar**: Carregue fichas salvas anteriormente
- **Armazenamento**: Dados ficam no `localStorage` do navegador

### Comandos de Debug (Console)

```javascript
// Ver estado atual
window.__coc.getState()

// Limpar todos os dados
window.__coc.clearData()
```

## 🎨 Customização

### Alterar Cores
Edite as variáveis CSS em `css/theme.css`:

```css
:root {
    --color-accent-primary: #58a6ff;
    --color-accent-cosmic: #6e40c9;
    --color-hp: #f85149;
    --color-mp: #a371f7;
    --color-sanity: #7ee787;
    /* ... */
}
```

### Adicionar Perícias
Edite `js/data/pericias.js`:

```javascript
export const baseSkills = [
    // ... perícias existentes
    { 
        id: 'minha_pericia', 
        name: 'Minha Perícia', 
        base: 10, 
        category: 'special' 
    }
];
```

### Adicionar Armas
Edite `js/data/armas.js`:

```javascript
export const weaponsLibrary = [
    // ... armas existentes
    {
        id: 'minha_arma',
        name: 'Minha Arma',
        type: 'Briga',
        skill: 'fighting_brawl',
        damage: '1D6',
        range: 'Toque',
        attacks: 1,
        ammo: '-',
        malfunction: null,
        era: 'Ambos'
    }
];
```

## 🔧 Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Variáveis CSS, Grid, Flexbox
- **JavaScript ES6+** - Módulos nativos (import/export)
- **localStorage** - Persistência de dados

**Nenhuma dependência externa!** Não usa:
- ❌ Node.js
- ❌ npm/yarn
- ❌ Webpack/Vite/Parcel
- ❌ React/Vue/Angular
- ❌ TypeScript
- ❌ Backend/API

## 📄 Licença

MIT License - Use livremente para fins pessoais ou comerciais.

## 🙏 Créditos

- **Call of Cthulhu** é uma marca registrada da Chaosium Inc.
- Este projeto é uma ferramenta não oficial para auxiliar jogadores
- Inspirado na obra de H.P. Lovecraft

---

*Ph'nglui mglw'nafh Cthulhu R'lyeh wgah'nagl fhtagn* 🐙
