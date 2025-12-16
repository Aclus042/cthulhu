/**
 * Call of Cthulhu - Calculator Module
 * Cálculos automáticos do sistema de jogo (7ª Edição)
 */

var Calculator = (function() {
    
    function calcHalf(value) {
        return Math.floor(value / 2);
    }
    
    function calcFifth(value) {
        return Math.floor(value / 5);
    }
    
    function calcMaxHP(con, siz) {
        return Math.floor((con + siz) / 10);
    }
    
    function calcMaxMP(pow) {
        return Math.floor(pow / 5);
    }
    
    function calcStartingSanity(pow) {
        return pow;
    }
    
    // Sanidade máxima = menor valor entre POD e (99 - Mythos)
    // Um personagem com 50 POD e 40% Mythos terá max sanity = min(50, 59) = 50
    // Um personagem com 70 POD e 40% Mythos terá max sanity = min(70, 59) = 59
    function calcMaxSanity(pow, mythosSkill) {
        pow = pow || 0;
        mythosSkill = mythosSkill || 0;
        var mythosLimit = 99 - mythosSkill;
        return Math.min(pow, mythosLimit);
    }
    
    function calcDamageBonusAndBuild(str, siz) {
        var total = str + siz;
        
        if (total <= 64) {
            return { damageBonus: '-2', build: -2 };
        } else if (total <= 84) {
            return { damageBonus: '-1', build: -1 };
        } else if (total <= 124) {
            return { damageBonus: '0', build: 0 };
        } else if (total <= 164) {
            return { damageBonus: '+1d4', build: 1 };
        } else if (total <= 204) {
            return { damageBonus: '+1d6', build: 2 };
        } else if (total <= 284) {
            return { damageBonus: '+2d6', build: 3 };
        } else if (total <= 364) {
            return { damageBonus: '+3d6', build: 4 };
        } else if (total <= 444) {
            return { damageBonus: '+4d6', build: 5 };
        } else {
            var extra = Math.floor((total - 444) / 80) + 5;
            return { damageBonus: '+' + extra + 'd6', build: extra };
        }
    }
    
    function calcMovementRate(dex, str, siz, age) {
        age = age || 0;
        var mov;
        
        if (dex < siz && str < siz) {
            mov = 7;
        } else if (dex > siz && str > siz) {
            mov = 9;
        } else {
            mov = 8;
        }
        
        if (age >= 80) {
            mov -= 5;
        } else if (age >= 70) {
            mov -= 4;
        } else if (age >= 60) {
            mov -= 3;
        } else if (age >= 50) {
            mov -= 2;
        } else if (age >= 40) {
            mov -= 1;
        }
        
        return Math.max(1, mov);
    }
    
    function calcDodge(dex) {
        return Math.floor(dex / 2);
    }
    
    function calcOccupationPoints(edu, occupation, attributes) {
        // Se tiver ocupação definida, usa a fórmula da ocupação
        if (occupation && attributes) {
            return Data.calculateOccupationPoints(occupation, attributes);
        }
        // Fallback para EDU × 4 (padrão antigo)
        return edu * 4;
    }
    
    function calcHobbyPoints(int) {
        return int * 2;
    }
    
    function calcAllDerived(attributes, age) {
        attributes = attributes || {};
        age = age || 0;
        
        var str = attributes.str || 0;
        var con = attributes.con || 0;
        var siz = attributes.siz || 0;
        var dex = attributes.dex || 0;
        var pow = attributes.pow || 0;
        
        var dbBuild = calcDamageBonusAndBuild(str, siz);
        var maxHP = calcMaxHP(con, siz);
        var maxMP = calcMaxMP(pow);
        var startingSan = calcStartingSanity(pow);
        
        return {
            hp: { current: maxHP, max: maxHP },
            mp: { current: maxMP, max: maxMP },
            sanity: { current: startingSan, max: calcMaxSanity(pow, 0), starting: startingSan },
            luck: { current: 0, starting: 0 },
            move: calcMovementRate(dex, str, siz, age),
            damageBonus: dbBuild.damageBonus,
            build: dbBuild.build,
            dodge: calcDodge(dex)
        };
    }
    
    function recalcDerived(data) {
        var attributes = data.attributes || {};
        var age = parseInt(data.character && data.character.age) || 0;
        var derived = data.derived || {};
        
        var str = attributes.str || 0;
        var con = attributes.con || 0;
        var siz = attributes.siz || 0;
        var dex = attributes.dex || 0;
        var pow = attributes.pow || 0;
        
        var dbBuild = calcDamageBonusAndBuild(str, siz);
        
        derived.hp = derived.hp || {};
        derived.hp.max = calcMaxHP(con, siz);
        
        derived.mp = derived.mp || {};
        derived.mp.max = calcMaxMP(pow);
        
        derived.sanity = derived.sanity || {};
        derived.sanity.max = calcMaxSanity(pow, data.skills && data.skills.cthulhu_mythos || 0);
        derived.sanity.starting = calcStartingSanity(pow);
        
        derived.move = calcMovementRate(dex, str, siz, age);
        derived.damageBonus = dbBuild.damageBonus;
        derived.build = dbBuild.build;
        derived.dodge = calcDodge(dex);
        
        data.derived = derived;
        return derived;
    }
    
    // Rolar dados
    function rollDice(formula) {
        // Suporta: 1D6, 2D6+2, 1D10+1D4, 1D6+BD
        formula = formula.toUpperCase().replace(/\s/g, '');
        var result = 0;
        
        // Substitui BD pelo bônus de dano real (precisa ser passado)
        var parts = formula.split(/(?=[+-])/);
        
        for (var i = 0; i < parts.length; i++) {
            var part = parts[i];
            if (part.indexOf('D') !== -1) {
                var sign = 1;
                if (part.charAt(0) === '-') {
                    sign = -1;
                    part = part.substring(1);
                } else if (part.charAt(0) === '+') {
                    part = part.substring(1);
                }
                
                var diceMatch = part.match(/(\d*)D(\d+)/);
                if (diceMatch) {
                    var count = parseInt(diceMatch[1]) || 1;
                    var sides = parseInt(diceMatch[2]);
                    var diceTotal = 0;
                    for (var j = 0; j < count; j++) {
                        diceTotal += Math.floor(Math.random() * sides) + 1;
                    }
                    result += sign * diceTotal;
                }
            } else if (part !== 'BD' && part !== '+BD' && part !== '-BD') {
                var num = parseInt(part);
                if (!isNaN(num)) {
                    result += num;
                }
            }
        }
        
        return result;
    }
    
    return {
        calcHalf: calcHalf,
        calcFifth: calcFifth,
        calcMaxHP: calcMaxHP,
        calcMaxMP: calcMaxMP,
        calcStartingSanity: calcStartingSanity,
        calcMaxSanity: calcMaxSanity,
        calcDamageBonusAndBuild: calcDamageBonusAndBuild,
        calcMovementRate: calcMovementRate,
        calcDodge: calcDodge,
        calcOccupationPoints: calcOccupationPoints,
        calcHobbyPoints: calcHobbyPoints,
        calcAllDerived: calcAllDerived,
        recalcDerived: recalcDerived,
        rollDice: rollDice
    };
})();
