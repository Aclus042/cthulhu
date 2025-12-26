/**
 * Call of Cthulhu - Sistema de Rolagem de Dados
 * 7ª Edição - Regras Completas
 */

var Dice = (function() {
    
    // ========================================
    // CONSTANTES
    // ========================================
    
    var RESULT_TYPES = {
        CRITICAL: 'critical',
        EXTREME: 'extreme',
        HARD: 'hard',
        REGULAR: 'regular',
        FAILURE: 'failure',
        FUMBLE: 'fumble'
    };
    
    var RESULT_LABELS = {
        critical: { text: 'Crítico!', icon: '🌟', class: 'roll-critical' },
        extreme: { text: 'Extremo!', icon: '✨', class: 'roll-extreme' },
        hard: { text: 'Bom', icon: '✅', class: 'roll-hard' },
        regular: { text: 'Sucesso', icon: '✅', class: 'roll-success' },
        failure: { text: 'Falha', icon: '❌', class: 'roll-fail' },
        fumble: { text: 'Desastre!', icon: '💀', class: 'roll-fumble' }
    };
    
    // Labels de distância
    var RANGE_LABELS = {
        short: 'Curta',
        medium: 'Média',
        long: 'Longa'
    };
    
    // ========================================
    // FUNÇÕES DE DANO POR DISTÂNCIA
    // ========================================
    
    /**
     * Verifica se uma arma possui dano variável por distância
     * Retorna true se o dano contém múltiplos valores separados por /
     */
    function hasRangeBasedDamage(weapon) {
        if (!weapon || !weapon.damage) return false;
        return weapon.damage.indexOf('/') !== -1;
    }
    
    /**
     * Parseia o dano por distância de uma arma
     * Exemplo: "4D6 / 2D6 / 1D6" retorna { short: "4D6", medium: "2D6", long: "1D6" }
     */
    function parseRangeDamage(damageString) {
        if (!damageString || damageString.indexOf('/') === -1) {
            return null;
        }
        
        var parts = damageString.split('/').map(function(s) { return s.trim(); });
        
        return {
            short: parts[0] || '1D3',
            medium: parts[1] || parts[0] || '1D3',
            long: parts[2] || parts[1] || parts[0] || '1D3'
        };
    }
    
    /**
     * Parseia a distância/alcance de uma arma
     * Exemplo: "10 / 20 / 50 metros" retorna { short: "10", medium: "20", long: "50" }
     */
    function parseRangeDistance(rangeString) {
        if (!rangeString || rangeString.indexOf('/') === -1) {
            return null;
        }
        
        var cleaned = rangeString.replace(/metros?/gi, '').trim();
        var parts = cleaned.split('/').map(function(s) { return s.trim(); });
        
        return {
            short: parts[0] || '?',
            medium: parts[1] || '?',
            long: parts[2] || '?'
        };
    }
    
    /**
     * Obtém o dano correto baseado na distância selecionada
     */
    function getDamageForRange(weapon, range) {
        if (!hasRangeBasedDamage(weapon)) {
            return weapon.damage || '1D3';
        }
        
        var rangeDamage = parseRangeDamage(weapon.damage);
        if (!rangeDamage) return weapon.damage || '1D3';
        
        switch (range) {
            case 'short': return rangeDamage.short;
            case 'medium': return rangeDamage.medium;
            case 'long': return rangeDamage.long;
            default: return rangeDamage.short;
        }
    }
    
    // ========================================
    // FUNÇÕES DE ROLAGEM BÁSICA
    // ========================================
    
    /**
     * Rola um dado de N lados
     */
    function rollDie(sides) {
        return Math.floor(Math.random() * sides) + 1;
    }
    
    /**
     * Rola múltiplos dados
     */
    function rollDice(count, sides) {
        var results = [];
        for (var i = 0; i < count; i++) {
            results.push(rollDie(sides));
        }
        return results;
    }
    
    /**
     * Rola 1D100
     */
    function rollD100() {
        return rollDie(100);
    }
    
    /**
     * Rola 1D10 (dezena para dados de bônus/penalidade)
     */
    function rollD10Tens() {
        // Retorna 0, 10, 20, ..., 90
        return rollDie(10) - 1;
    }
    
    // ========================================
    // ROLAGENS DE CRIAÇÃO DE PERSONAGEM
    // ========================================
    
    /**
     * Rola 3D6 x 5 (para FOR, CON, DES, APA, POD)
     */
    function roll3D6x5() {
        var dice = rollDice(3, 6);
        var sum = dice.reduce(function(a, b) { return a + b; }, 0);
        return {
            dice: dice,
            sum: sum,
            value: sum * 5
        };
    }
    
    /**
     * Rola (2D6 + 6) x 5 (para TAM, INT, EDU)
     */
    function roll2D6Plus6x5() {
        var dice = rollDice(2, 6);
        var sum = dice.reduce(function(a, b) { return a + b; }, 0) + 6;
        return {
            dice: dice,
            bonus: 6,
            sum: sum,
            value: sum * 5
        };
    }
    
    /**
     * Rola todas as características do Grupo A
     */
    function rollGroupA() {
        return {
            str: roll3D6x5(),
            con: roll3D6x5(),
            dex: roll3D6x5(),
            app: roll3D6x5(),
            pow: roll3D6x5()
        };
    }
    
    /**
     * Rola todas as características do Grupo B
     */
    function rollGroupB() {
        return {
            siz: roll2D6Plus6x5(),
            int: roll2D6Plus6x5(),
            edu: roll2D6Plus6x5()
        };
    }
    
    /**
     * Rola a Sorte (isolada)
     */
    function rollLuck() {
        return roll3D6x5();
    }
    
    /**
     * Rola todas as características para criação de personagem
     */
    function rollAllCharacteristics() {
        return {
            groupA: rollGroupA(),
            groupB: rollGroupB(),
            luck: rollLuck()
        };
    }
    
    // ========================================
    // ROLAGENS D100 COM BÔNUS/PENALIDADE
    // ========================================
    
    /**
     * Rola D100 com dados de bônus ou penalidade
     * @param {number} bonusDice - Número de dados de bônus (positivo) ou penalidade (negativo)
     * @returns {object} Resultado da rolagem
     */
    function rollD100WithModifier(bonusDice) {
        bonusDice = bonusDice || 0;
        
        // Rola o D100 base
        var baseRoll = rollD100();
        var tensDigit = Math.floor(baseRoll / 10);
        var unitsDigit = baseRoll % 10;
        
        // Se for 100, tensDigit = 10, unitsDigit = 0
        if (baseRoll === 100) {
            tensDigit = 10;
            unitsDigit = 0;
        }
        
        var result = {
            baseRoll: baseRoll,
            tensDigit: tensDigit,
            unitsDigit: unitsDigit,
            bonusDice: bonusDice,
            extraTens: [],
            finalRoll: baseRoll,
            isBonus: bonusDice > 0,
            isPenalty: bonusDice < 0
        };
        
        // Se não há modificador, retorna o resultado base
        if (bonusDice === 0) {
            return result;
        }
        
        // Rola dados extras (dezenas)
        var absBonus = Math.abs(bonusDice);
        for (var i = 0; i < absBonus; i++) {
            result.extraTens.push(rollD10Tens());
        }
        
        // Determina o melhor ou pior resultado
        var allTens = [tensDigit].concat(result.extraTens);
        
        if (bonusDice > 0) {
            // Bônus: escolhe o menor resultado
            var bestTens = Math.min.apply(null, allTens);
            
            // Caso especial: se unitsDigit é 0 e temos uma dezena de 0, resultado é 100 ou 10
            if (unitsDigit === 0) {
                // Verificar se 0 está disponível nas dezenas
                var hasZeroTens = allTens.indexOf(0) !== -1;
                if (hasZeroTens) {
                    // Com bônus, preferimos 10 (dezena 0 + unidade 0 = 100, mas dezena 1 + unidade 0 = 10)
                    // Na verdade, dezena 0 + unidade 0 = pode ser 100 ou 10
                    // Para bônus, queremos o menor, então se temos dezena 0, é 10 (não 100)
                    bestTens = 0;
                    result.finalRoll = 10; // 0 + 0 = escolhemos 10 como menor possível
                } else {
                    result.finalRoll = bestTens * 10 + unitsDigit;
                    if (result.finalRoll === 0) result.finalRoll = 100;
                }
            } else {
                result.finalRoll = bestTens * 10 + unitsDigit;
            }
        } else {
            // Penalidade: escolhe o maior resultado
            var worstTens = Math.max.apply(null, allTens);
            
            // Caso especial: unitsDigit 0 com dezena 0 pode ser 100
            if (unitsDigit === 0) {
                var hasZeroTens = allTens.indexOf(0) !== -1;
                if (hasZeroTens && worstTens === 0) {
                    // 00 + 0 = 100 é o pior resultado
                    result.finalRoll = 100;
                } else {
                    result.finalRoll = worstTens * 10 + unitsDigit;
                    if (result.finalRoll === 0) result.finalRoll = 100;
                }
            } else {
                result.finalRoll = worstTens * 10 + unitsDigit;
            }
        }
        
        result.chosenTens = bonusDice > 0 ? Math.min.apply(null, allTens) : Math.max.apply(null, allTens);
        
        return result;
    }
    
    // ========================================
    // CLASSIFICAÇÃO DE RESULTADOS
    // ========================================
    
    /**
     * Classifica o resultado de uma rolagem D100
     * @param {number} roll - Valor rolado
     * @param {number} target - Valor alvo (perícia/característica)
     * @returns {string} Tipo de resultado
     */
    function classifyResult(roll, target) {
        var half = Math.floor(target / 2);
        var fifth = Math.floor(target / 5);
        
        // Crítico: sempre 01
        if (roll === 1) {
            return RESULT_TYPES.CRITICAL;
        }
        
        // Desastre (Fumble):
        // - Se target < 50: resultado 96-100 é desastre
        // - Se target >= 50: apenas 100 é desastre
        if (target < 50 && roll >= 96) {
            return RESULT_TYPES.FUMBLE;
        }
        if (target >= 50 && roll === 100) {
            return RESULT_TYPES.FUMBLE;
        }
        
        // Extremo: resultado <= 1/5 do valor
        if (roll <= fifth) {
            return RESULT_TYPES.EXTREME;
        }
        
        // Difícil (Bom): resultado <= 1/2 do valor
        if (roll <= half) {
            return RESULT_TYPES.HARD;
        }
        
        // Sucesso Regular: resultado <= valor
        if (roll <= target) {
            return RESULT_TYPES.REGULAR;
        }
        
        // Falha
        return RESULT_TYPES.FAILURE;
    }
    
    /**
     * Verifica se o resultado é um sucesso
     */
    function isSuccess(resultType) {
        return resultType === RESULT_TYPES.CRITICAL ||
               resultType === RESULT_TYPES.EXTREME ||
               resultType === RESULT_TYPES.HARD ||
               resultType === RESULT_TYPES.REGULAR;
    }
    
    // ========================================
    // ROLAGEM DE PERÍCIAS/CARACTERÍSTICAS
    // ========================================
    
    /**
     * Realiza uma rolagem de teste
     * @param {object} options - Opções da rolagem
     * @param {string} options.name - Nome do que está sendo rolado
     * @param {number} options.target - Valor alvo
     * @param {number} options.bonusDice - Dados de bônus/penalidade
     * @param {string} options.type - Tipo: 'skill', 'attribute', 'weapon'
     * @returns {object} Resultado completo da rolagem
     */
    function rollTest(options) {
        var name = options.name || 'Teste';
        var target = options.target || 50;
        var bonusDice = options.bonusDice || 0;
        var type = options.type || 'skill';
        
        var rollResult = rollD100WithModifier(bonusDice);
        var resultType = classifyResult(rollResult.finalRoll, target);
        var resultLabel = RESULT_LABELS[resultType];
        
        return {
            name: name,
            type: type,
            target: target,
            half: Math.floor(target / 2),
            fifth: Math.floor(target / 5),
            roll: rollResult,
            resultType: resultType,
            resultLabel: resultLabel,
            isSuccess: isSuccess(resultType),
            isCritical: resultType === RESULT_TYPES.CRITICAL,
            isExtreme: resultType === RESULT_TYPES.EXTREME || resultType === RESULT_TYPES.CRITICAL,
            isFumble: resultType === RESULT_TYPES.FUMBLE
        };
    }
    
    // ========================================
    // ROLAGEM DE DANO
    // ========================================
    
    /**
     * Parseia uma string de dano e rola os dados
     * Exemplos: "1D6", "2D6+2", "1D8 + DX", "1D10+2"
     */
    function rollDamage(damageString, damageBonus) {
        damageBonus = damageBonus || '';
        
        var result = {
            formula: damageString,
            dice: [],
            modifiers: [],
            bonusDice: [],
            total: 0,
            breakdown: ''
        };
        
        // Remove espaços e converte para maiúsculas
        var formula = damageString.toUpperCase().replace(/\s+/g, '');
        
        // Substitui DX por bônus de dano se presente
        if (formula.indexOf('DX') !== -1 || formula.indexOf('+DX') !== -1 || damageString.toLowerCase().indexOf('dx') !== -1) {
            // Se tem DX, adiciona o bônus de dano separadamente
            formula = formula.replace(/\+?DX/g, '').replace(/\+?MEIODX/g, '');
        }
        
        // Encontra todos os dados (ex: 1D6, 2D10)
        var dicePattern = /(\d+)D(\d+)/gi;
        var match;
        var breakdownParts = [];
        
        while ((match = dicePattern.exec(formula)) !== null) {
            var count = parseInt(match[1]);
            var sides = parseInt(match[2]);
            var rolls = rollDice(count, sides);
            var sum = rolls.reduce(function(a, b) { return a + b; }, 0);
            
            result.dice.push({
                count: count,
                sides: sides,
                rolls: rolls,
                sum: sum
            });
            
            result.total += sum;
            breakdownParts.push(count + 'D' + sides + ' (' + rolls.join('+') + ' = ' + sum + ')');
        }
        
        // Encontra modificadores fixos (ex: +2, -1)
        var modPattern = /([+-])(\d+)(?!D)/gi;
        var tempFormula = formula.replace(dicePattern, '');
        
        while ((match = modPattern.exec(tempFormula)) !== null) {
            var sign = match[1] === '+' ? 1 : -1;
            var value = parseInt(match[2]) * sign;
            result.modifiers.push(value);
            result.total += value;
            breakdownParts.push((value >= 0 ? '+' : '') + value);
        }
        
        // Adiciona bônus de dano se aplicável
        if (damageBonus && damageBonus !== '0' && damageBonus !== '-') {
            var bonusResult = parseBonusDamage(damageBonus);
            if (bonusResult.total !== 0) {
                result.bonusDice = bonusResult.dice;
                result.total += bonusResult.total;
                breakdownParts.push('BD: ' + bonusResult.breakdown);
            }
        }
        
        result.breakdown = breakdownParts.join(' + ');
        
        return result;
    }
    
    /**
     * Parseia o bônus de dano do personagem
     */
    function parseBonusDamage(bonusString) {
        var result = {
            dice: [],
            total: 0,
            breakdown: ''
        };
        
        if (!bonusString || bonusString === '0' || bonusString === '-') {
            return result;
        }
        
        var str = bonusString.toUpperCase().replace(/\s+/g, '');
        
        // Verifica se é modificador negativo simples (-1, -2)
        var negMatch = str.match(/^-(\d+)$/);
        if (negMatch) {
            result.total = -parseInt(negMatch[1]);
            result.breakdown = str;
            return result;
        }
        
        // Verifica se é modificador positivo simples (+1, +2)
        var posMatch = str.match(/^\+?(\d+)$/);
        if (posMatch) {
            result.total = parseInt(posMatch[1]);
            result.breakdown = '+' + result.total;
            return result;
        }
        
        // Parseia dados (ex: +1D4, +2D6)
        var diceMatch = str.match(/\+?(\d+)D(\d+)/i);
        if (diceMatch) {
            var count = parseInt(diceMatch[1]);
            var sides = parseInt(diceMatch[2]);
            var rolls = rollDice(count, sides);
            var sum = rolls.reduce(function(a, b) { return a + b; }, 0);
            
            result.dice.push({
                count: count,
                sides: sides,
                rolls: rolls,
                sum: sum
            });
            
            result.total = sum;
            result.breakdown = '+' + count + 'D' + sides + ' (' + rolls.join('+') + ')';
        }
        
        return result;
    }
    
    // ========================================
    // ROLAGEM DE COMBATE COMPLETA
    // ========================================
    
    /**
     * Realiza uma rolagem de ataque completa
     */
    function rollAttack(options) {
        var weapon = options.weapon || {};
        var skillValue = options.skillValue || 25;
        var skillName = options.skillName || 'Ataque';
        var bonusDice = options.bonusDice || 0;
        var damageBonus = options.damageBonus || '0';
        var malfunction = parseInt(weapon.malfunction) || 100;
        var selectedRange = options.selectedRange || 'short';
        
        // Rola o ataque
        var attackResult = rollTest({
            name: weapon.name || 'Ataque',
            target: skillValue,
            bonusDice: bonusDice,
            type: 'weapon'
        });
        
        // Adiciona informações da arma
        attackResult.weaponName = weapon.name || 'Ataque';
        attackResult.skillName = skillName;
        
        // Verifica defeito de arma
        var hasMalfunction = attackResult.roll.finalRoll >= malfunction;
        attackResult.hasMalfunction = hasMalfunction;
        attackResult.malfunctionThreshold = malfunction;
        
        // Verifica se arma tem dano por distância
        var hasRangeDamage = hasRangeBasedDamage(weapon);
        attackResult.hasRangeBasedDamage = hasRangeDamage;
        
        if (hasRangeDamage) {
            attackResult.selectedRange = selectedRange;
            attackResult.rangeLabel = RANGE_LABELS[selectedRange] || 'Curta';
        }
        
        // Se acertou, rola o dano
        if (attackResult.isSuccess) {
            // Usa o dano baseado na distância se aplicável
            var baseDamage;
            if (hasRangeDamage) {
                baseDamage = getDamageForRange(weapon, selectedRange);
                attackResult.baseDamageForRange = baseDamage;
            } else {
                baseDamage = weapon.damage || '1D3';
            }
            
            var damageResult = rollDamage(baseDamage, damageBonus);
            
            // Extremo ou Crítico dobra o dano
            if (attackResult.isExtreme) {
                damageResult.criticalMultiplier = 2;
                damageResult.originalTotal = damageResult.total;
                damageResult.total *= 2;
            }
            
            attackResult.damage = damageResult;
        }
        
        return attackResult;
    }
    
    // ========================================
    // INTERFACE DE EXIBIÇÃO
    // ========================================
    
    var currentBonusDice = 0;
    var resultBoxVisible = false;
    
    /**
     * Cria e exibe a caixa de resultado flutuante
     */
    function showResultBox(result) {
        // Remove caixa existente
        hideResultBox();
        
        var box = document.createElement('div');
        box.id = 'dice-result-box';
        box.className = 'dice-result-box ' + result.resultLabel.class;
        
        // Monta o título com informações da arma e distância
        var titleText = Utils.escapeHtml(result.name);
        if (result.hasRangeBasedDamage && result.rangeLabel) {
            titleText += ' — Alcance ' + result.rangeLabel;
        }
        
        var html = '\
        <div class="dice-result-box__header">\
            <span class="dice-result-box__title">' + titleText + '</span>\
            <button class="dice-result-box__close" onclick="Dice.hideResultBox()">&times;</button>\
        </div>\
        <div class="dice-result-box__body">';
        
        // Mostra a perícia usada (se for ataque de arma)
        if (result.skillName) {
            html += '\
            <div class="dice-result-box__skill-used">\
                <span class="skill-used-label">Perícia:</span>\
                <span class="skill-used-name">' + Utils.escapeHtml(result.skillName) + '</span>\
            </div>';
        }
        
        html += '\
            <div class="dice-result-box__roll">\
                <span class="dice-result-box__roll-value">' + result.roll.finalRoll + '</span>\
                <span class="dice-result-box__roll-label">rolado</span>\
            </div>\
            <div class="dice-result-box__target">\
                <span class="dice-result-box__target-label">Alvo:</span>\
                <span class="dice-result-box__target-values">\
                    <span class="target-regular">' + result.target + '</span>\
                    <span class="target-hard">½ ' + result.half + '</span>\
                    <span class="target-extreme">⅕ ' + result.fifth + '</span>\
                </span>\
            </div>';
        
        // Mostra dados extras se houver bônus/penalidade
        if (result.roll.bonusDice !== 0) {
            html += '\
            <div class="dice-result-box__modifier">\
                <span class="modifier-label">' + (result.roll.isBonus ? 'Dados de Bônus' : 'Dados de Penalidade') + ':</span>\
                <span class="modifier-dice">';
            
            // Mostra todas as dezenas
            var allTens = [result.roll.tensDigit].concat(result.roll.extraTens);
            allTens.forEach(function(t, i) {
                var isChosen = (result.roll.isBonus && t === Math.min.apply(null, allTens)) ||
                               (result.roll.isPenalty && t === Math.max.apply(null, allTens));
                html += '<span class="tens-die' + (isChosen ? ' chosen' : '') + '">' + (t * 10) + '</span>';
            });
            
            html += '</span>\
            </div>';
        }
        
        html += '\
            <div class="dice-result-box__result">\
                <span class="result-icon">' + result.resultLabel.icon + '</span>\
                <span class="result-text">' + result.resultLabel.text + '</span>\
            </div>';
        
        // Mostra dano se aplicável
        if (result.damage) {
            // Mostra o dano base usado (especialmente útil para armas com dano por distância)
            var damageInfo = '';
            if (result.hasRangeBasedDamage && result.baseDamageForRange) {
                damageInfo = '<span class="damage-base">Dano base: ' + result.baseDamageForRange + '</span>';
            }
            
            html += '\
            <div class="dice-result-box__damage">\
                <span class="damage-label">💥 Dano:</span>\
                <span class="damage-value">' + result.damage.total + '</span>\
                ' + (result.isExtreme ? '<span class="damage-critical">(Extremo! x2)</span>' : '') + '\
                ' + damageInfo + '\
                <span class="damage-breakdown">' + result.damage.breakdown + '</span>\
            </div>';
        }
        
        // Mostra defeito de arma
        if (result.hasMalfunction) {
            html += '\
            <div class="dice-result-box__malfunction">\
                <span class="malfunction-icon">⚠️</span>\
                <span class="malfunction-text">Defeito de Arma!</span>\
            </div>';
        }
        
        html += '</div>';
        
        box.innerHTML = html;
        document.body.appendChild(box);
        
        // Animação de entrada
        setTimeout(function() {
            box.classList.add('visible');
        }, 10);
        
        resultBoxVisible = true;
        
        // Auto-hide após 8 segundos
        setTimeout(function() {
            if (resultBoxVisible) {
                hideResultBox();
            }
        }, 8000);
    }
    
    /**
     * Esconde a caixa de resultado
     */
    function hideResultBox() {
        var box = document.getElementById('dice-result-box');
        if (box) {
            box.classList.remove('visible');
            setTimeout(function() {
                if (box.parentNode) {
                    box.parentNode.removeChild(box);
                }
            }, 300);
        }
        resultBoxVisible = false;
    }
    
    // ========================================
    // CONTROLE DE MODIFICADORES
    // ========================================
    
    /**
     * Obtém o número atual de dados de bônus/penalidade
     */
    function getBonusDice() {
        return currentBonusDice;
    }
    
    /**
     * Define o número de dados de bônus/penalidade
     */
    function setBonusDice(value) {
        currentBonusDice = Math.max(-3, Math.min(3, value));
        updateBonusDiceUI();
        return currentBonusDice;
    }
    
    /**
     * Incrementa o bônus
     */
    function addBonus() {
        return setBonusDice(currentBonusDice + 1);
    }
    
    /**
     * Incrementa a penalidade
     */
    function addPenalty() {
        return setBonusDice(currentBonusDice - 1);
    }
    
    /**
     * Reseta os modificadores
     */
    function resetModifiers() {
        return setBonusDice(0);
    }
    
    /**
     * Atualiza a UI dos modificadores
     */
    function updateBonusDiceUI() {
        var display = document.getElementById('dice-modifier-display');
        if (display) {
            var text = '';
            if (currentBonusDice > 0) {
                text = '+' + currentBonusDice + ' Bônus';
                display.className = 'dice-modifier-display bonus';
            } else if (currentBonusDice < 0) {
                text = currentBonusDice + ' Penalidade';
                display.className = 'dice-modifier-display penalty';
            } else {
                text = 'Normal';
                display.className = 'dice-modifier-display';
            }
            display.textContent = text;
        }
    }
    
    // ========================================
    // CRIAÇÃO DE INTERFACE DE ROLAGEM
    // ========================================
    
    /**
     * Cria o controle flutuante de modificadores
     */
    function createModifierControl() {
        // Remove se já existe
        var existing = document.getElementById('dice-modifier-control');
        if (existing) {
            existing.parentNode.removeChild(existing);
        }
        
        var control = document.createElement('div');
        control.id = 'dice-modifier-control';
        control.className = 'dice-modifier-control collapsed';
        
        control.innerHTML = '\
        <button class="dice-modifier-control__toggle" onclick="Dice.toggleModifierControl(event)" title="Modificadores de Dados">🎲</button>\
        <div class="dice-modifier-control__content">\
            <div class="dice-modifier-control__header">\
                <span class="dice-icon">🎲</span>\
                <span class="dice-modifier-control__title">Modificadores</span>\
            </div>\
            <div class="dice-modifier-control__body">\
                <button class="btn-modifier btn-penalty" onclick="Dice.addPenalty()" title="Adicionar Penalidade">−</button>\
                <span id="dice-modifier-display" class="dice-modifier-display">Normal</span>\
                <button class="btn-modifier btn-bonus" onclick="Dice.addBonus()" title="Adicionar Bônus">+</button>\
            </div>\
            <button class="btn-reset" onclick="Dice.resetModifiers()" title="Resetar">↺</button>\
        </div>';
        
        document.body.appendChild(control);
        
        return control;
    }
    
    /**
     * Alterna o estado do controle de modificadores
     */
    function toggleModifierControl(event) {
        if (event) {
            event.stopPropagation();
        }
        var control = document.getElementById('dice-modifier-control');
        if (control) {
            if (control.classList.contains('collapsed')) {
                control.classList.remove('collapsed');
                control.classList.add('expanded');
            } else {
                control.classList.remove('expanded');
                control.classList.add('collapsed');
            }
        }
    }
    
    // ========================================
    // CRIAÇÃO DE PERSONAGEM - INTERFACE
    // ========================================
    
    /**
     * Estado da criação de personagem
     */
    var creationState = {
        groupA: null,
        groupB: null,
        luck: null,
        assignments: {
            str: null, con: null, dex: null, app: null, pow: null,
            siz: null, int: null, edu: null
        }
    };
    
    /**
     * Rola e exibe a interface de criação de personagem
     */
    function showCharacterCreation(container, onComplete) {
        // Rola todos os valores
        var rolls = rollAllCharacteristics();
        creationState.groupA = rolls.groupA;
        creationState.groupB = rolls.groupB;
        creationState.luck = rolls.luck;
        
        // Prepara os valores do Grupo A
        var groupAValues = [
            { key: 'str', value: rolls.groupA.str.value, dice: rolls.groupA.str.dice },
            { key: 'con', value: rolls.groupA.con.value, dice: rolls.groupA.con.dice },
            { key: 'dex', value: rolls.groupA.dex.value, dice: rolls.groupA.dex.dice },
            { key: 'app', value: rolls.groupA.app.value, dice: rolls.groupA.app.dice },
            { key: 'pow', value: rolls.groupA.pow.value, dice: rolls.groupA.pow.dice }
        ];
        
        // Prepara os valores do Grupo B
        var groupBValues = [
            { key: 'siz', value: rolls.groupB.siz.value, dice: rolls.groupB.siz.dice },
            { key: 'int', value: rolls.groupB.int.value, dice: rolls.groupB.int.dice },
            { key: 'edu', value: rolls.groupB.edu.value, dice: rolls.groupB.edu.dice }
        ];
        
        var html = '\
        <div class="character-creation-roller">\
            <div class="creation-header">\
                <h2>🎲 Rolagem de Características</h2>\
                <p>Distribua os valores rolados entre as características de cada grupo.</p>\
            </div>\
            \
            <div class="creation-groups">\
                <div class="creation-group" id="creation-group-a">\
                    <div class="creation-group__header">\
                        <h3>Grupo A — 3D6 × 5</h3>\
                        <p class="creation-group__hint">FOR, CON, DES, APA, POD</p>\
                    </div>\
                    <div class="creation-values" id="group-a-values">\
                        ' + groupAValues.map(function(v, i) {
                            return '<div class="creation-value" data-group="A" data-index="' + i + '" data-value="' + v.value + '" draggable="true">\
                                <span class="creation-value__number">' + v.value + '</span>\
                                <span class="creation-value__dice">(' + v.dice.join('+') + ')</span>\
                            </div>';
                        }).join('') + '\
                    </div>\
                    <div class="creation-slots">\
                        <div class="creation-slot" data-attr="str" data-group="A">\
                            <span class="slot-label">FOR</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                        <div class="creation-slot" data-attr="con" data-group="A">\
                            <span class="slot-label">CON</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                        <div class="creation-slot" data-attr="dex" data-group="A">\
                            <span class="slot-label">DES</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                        <div class="creation-slot" data-attr="app" data-group="A">\
                            <span class="slot-label">APA</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                        <div class="creation-slot" data-attr="pow" data-group="A">\
                            <span class="slot-label">POD</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                    </div>\
                </div>\
                \
                <div class="creation-group" id="creation-group-b">\
                    <div class="creation-group__header">\
                        <h3>Grupo B — (2D6+6) × 5</h3>\
                        <p class="creation-group__hint">TAM, INT, EDU</p>\
                    </div>\
                    <div class="creation-values" id="group-b-values">\
                        ' + groupBValues.map(function(v, i) {
                            return '<div class="creation-value" data-group="B" data-index="' + i + '" data-value="' + v.value + '" draggable="true">\
                                <span class="creation-value__number">' + v.value + '</span>\
                                <span class="creation-value__dice">(' + v.dice.join('+') + '+6)</span>\
                            </div>';
                        }).join('') + '\
                    </div>\
                    <div class="creation-slots">\
                        <div class="creation-slot" data-attr="siz" data-group="B">\
                            <span class="slot-label">TAM</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                        <div class="creation-slot" data-attr="int" data-group="B">\
                            <span class="slot-label">INT</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                        <div class="creation-slot" data-attr="edu" data-group="B">\
                            <span class="slot-label">EDU</span>\
                            <span class="slot-value">—</span>\
                        </div>\
                    </div>\
                </div>\
                \
                <div class="creation-group creation-group--luck" id="creation-group-luck">\
                    <div class="creation-group__header">\
                        <h3>Sorte — 3D6 × 5</h3>\
                        <p class="creation-group__hint">Não pode ser trocada</p>\
                    </div>\
                    <div class="creation-luck-value">\
                        <span class="luck-icon">🍀</span>\
                        <span class="luck-number">' + rolls.luck.value + '</span>\
                        <span class="luck-dice">(' + rolls.luck.dice.join('+') + ')</span>\
                    </div>\
                </div>\
            </div>\
            \
            <div class="creation-actions">\
                <button class="btn btn-secondary" id="btn-reroll-all">🎲 Rolar Novamente</button>\
                <button class="btn btn-primary" id="btn-confirm-creation" disabled>✓ Confirmar</button>\
            </div>\
        </div>';
        
        container.innerHTML = html;
        
        // Configura drag and drop
        setupCreationDragDrop(container, onComplete);
    }
    
    /**
     * Configura drag and drop para criação de personagem
     */
    function setupCreationDragDrop(container, onComplete) {
        var draggedElement = null;
        var assignedValues = { A: {}, B: {} };
        var availableValues = {
            A: [],
            B: []
        };
        
        // Inicializa valores disponíveis
        container.querySelectorAll('#group-a-values .creation-value').forEach(function(el) {
            availableValues.A.push({
                element: el,
                value: parseInt(el.getAttribute('data-value')),
                assigned: false
            });
        });
        
        container.querySelectorAll('#group-b-values .creation-value').forEach(function(el) {
            availableValues.B.push({
                element: el,
                value: parseInt(el.getAttribute('data-value')),
                assigned: false
            });
        });
        
        // Eventos de drag
        container.querySelectorAll('.creation-value').forEach(function(el) {
            el.addEventListener('dragstart', function(e) {
                draggedElement = el;
                el.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            });
            
            el.addEventListener('dragend', function() {
                el.classList.remove('dragging');
                draggedElement = null;
            });
            
            // Clique para selecionar
            el.addEventListener('click', function() {
                var group = el.getAttribute('data-group');
                container.querySelectorAll('.creation-value[data-group="' + group + '"]').forEach(function(v) {
                    v.classList.remove('selected');
                });
                el.classList.add('selected');
            });
        });
        
        // Eventos de drop nos slots
        container.querySelectorAll('.creation-slot').forEach(function(slot) {
            slot.addEventListener('dragover', function(e) {
                e.preventDefault();
                if (draggedElement) {
                    var dragGroup = draggedElement.getAttribute('data-group');
                    var slotGroup = slot.getAttribute('data-group');
                    if (dragGroup === slotGroup) {
                        slot.classList.add('drag-over');
                    }
                }
            });
            
            slot.addEventListener('dragleave', function() {
                slot.classList.remove('drag-over');
            });
            
            slot.addEventListener('drop', function(e) {
                e.preventDefault();
                slot.classList.remove('drag-over');
                
                if (draggedElement) {
                    var dragGroup = draggedElement.getAttribute('data-group');
                    var slotGroup = slot.getAttribute('data-group');
                    
                    if (dragGroup === slotGroup) {
                        var value = parseInt(draggedElement.getAttribute('data-value'));
                        var attr = slot.getAttribute('data-attr');
                        
                        // Verifica se já tem valor neste slot
                        var previousValue = assignedValues[slotGroup][attr];
                        if (previousValue !== undefined) {
                            // Libera o valor anterior
                            var prevEl = container.querySelector('.creation-value[data-group="' + slotGroup + '"][data-value="' + previousValue + '"]');
                            if (prevEl) {
                                prevEl.classList.remove('assigned');
                            }
                        }
                        
                        // Atribui o novo valor
                        assignedValues[slotGroup][attr] = value;
                        slot.querySelector('.slot-value').textContent = value;
                        slot.classList.add('filled');
                        draggedElement.classList.add('assigned');
                        
                        checkComplete();
                    }
                }
            });
            
            // Clique no slot para atribuir valor selecionado
            slot.addEventListener('click', function() {
                var slotGroup = slot.getAttribute('data-group');
                var selected = container.querySelector('.creation-value[data-group="' + slotGroup + '"].selected:not(.assigned)');
                
                if (selected) {
                    var value = parseInt(selected.getAttribute('data-value'));
                    var attr = slot.getAttribute('data-attr');
                    
                    // Verifica se já tem valor neste slot
                    var previousValue = assignedValues[slotGroup][attr];
                    if (previousValue !== undefined) {
                        var prevEl = container.querySelector('.creation-value[data-group="' + slotGroup + '"][data-value="' + previousValue + '"]');
                        if (prevEl) {
                            prevEl.classList.remove('assigned');
                        }
                    }
                    
                    assignedValues[slotGroup][attr] = value;
                    slot.querySelector('.slot-value').textContent = value;
                    slot.classList.add('filled');
                    selected.classList.add('assigned');
                    selected.classList.remove('selected');
                    
                    checkComplete();
                }
            });
        });
        
        // Verifica se todos os valores foram atribuídos
        function checkComplete() {
            var allAssignedA = Object.keys(assignedValues.A).length === 5;
            var allAssignedB = Object.keys(assignedValues.B).length === 3;
            
            var confirmBtn = container.querySelector('#btn-confirm-creation');
            confirmBtn.disabled = !(allAssignedA && allAssignedB);
        }
        
        // Botão de rolar novamente
        var rerollBtn = container.querySelector('#btn-reroll-all');
        rerollBtn.addEventListener('click', function() {
            showCharacterCreation(container, onComplete);
        });
        
        // Botão de confirmar
        var confirmBtn = container.querySelector('#btn-confirm-creation');
        confirmBtn.addEventListener('click', function() {
            if (!confirmBtn.disabled) {
                var result = {
                    str: assignedValues.A.str,
                    con: assignedValues.A.con,
                    dex: assignedValues.A.dex,
                    app: assignedValues.A.app,
                    pow: assignedValues.A.pow,
                    siz: assignedValues.B.siz,
                    int: assignedValues.B.int,
                    edu: assignedValues.B.edu,
                    luck: creationState.luck.value
                };
                
                if (typeof onComplete === 'function') {
                    onComplete(result);
                }
            }
        });
    }
    
    // ========================================
    // INICIALIZAÇÃO
    // ========================================
    
    function init() {
        createModifierControl();
    }
    
    // ========================================
    // API PÚBLICA
    // ========================================
    
    return {
        // Rolagem básica
        rollDie: rollDie,
        rollDice: rollDice,
        rollD100: rollD100,
        
        // Criação de personagem
        roll3D6x5: roll3D6x5,
        roll2D6Plus6x5: roll2D6Plus6x5,
        rollGroupA: rollGroupA,
        rollGroupB: rollGroupB,
        rollLuck: rollLuck,
        rollAllCharacteristics: rollAllCharacteristics,
        showCharacterCreation: showCharacterCreation,
        
        // Rolagens de jogo
        rollD100WithModifier: rollD100WithModifier,
        rollTest: rollTest,
        classifyResult: classifyResult,
        isSuccess: isSuccess,
        
        // Combate
        rollDamage: rollDamage,
        rollAttack: rollAttack,
        
        // Dano por distância
        hasRangeBasedDamage: hasRangeBasedDamage,
        parseRangeDamage: parseRangeDamage,
        parseRangeDistance: parseRangeDistance,
        getDamageForRange: getDamageForRange,
        RANGE_LABELS: RANGE_LABELS,
        
        // UI
        showResultBox: showResultBox,
        hideResultBox: hideResultBox,
        createModifierControl: createModifierControl,
        toggleModifierControl: toggleModifierControl,
        
        // Modificadores
        getBonusDice: getBonusDice,
        setBonusDice: setBonusDice,
        addBonus: addBonus,
        addPenalty: addPenalty,
        resetModifiers: resetModifiers,
        
        // Constantes
        RESULT_TYPES: RESULT_TYPES,
        RESULT_LABELS: RESULT_LABELS,
        
        // Inicialização
        init: init
    };
})();
