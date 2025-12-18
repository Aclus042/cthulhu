/**
 * Call of Cthulhu - Storage Module
 * Gerenciamento de persistência local usando localStorage
 */

var Storage = (function() {
    var STORAGE_KEY = 'coc_investigator';
    var STORAGE_VERSION = '1.0.0';

    var defaultInvestigator = {
        version: STORAGE_VERSION,
        character: {
            name: '',
            occupation: '',
            occupationId: '',
            age: '',
            sex: '',
            residence: '',
            birthplace: '',
            appearance: '',
            history: '',
            ideology: '',
            importantPeople: '',
            significantPlaces: '',
            treasuredPossessions: '',
            traits: '',
            phobias: '',
            manias: ''
        },
        // Escolhas de perícias opcionais da ocupação
        occupationChoices: {
            choiceSelections: [],  // Perícias escolhidas de listas específicas (type: 'choice')
            anySelections: []      // Perícias livres escolhidas (type: 'any')
        },
        attributes: {
            str: 0, con: 0, siz: 0, dex: 0,
            int: 0, pow: 0, edu: 0, app: 0
        },
        derived: {
            hp: { current: 0, max: 0 },
            mp: { current: 0, max: 0 },
            sanity: { current: 0, max: 0, starting: 0 },
            luck: { current: 0, starting: 0 },
            move: 0,
            damageBonus: '',
            build: 0,
            dodge: 0
        },
        skills: {},
        customSkills: [],
        points: {
            occupationSpent: 0,
            hobbySpent: 0
        },
        inventory: {
            credit: '',
            cash: '',
            notes: '',
            items: [],
            weapons: []
        },
        combat: {
            armor: 0
        }
    };

    function deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function deepMerge(target, source) {
        for (var key in source) {
            if (source.hasOwnProperty(key)) {
                if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                    if (!target[key]) target[key] = {};
                    deepMerge(target[key], source[key]);
                } else {
                    target[key] = source[key];
                }
            }
        }
        return target;
    }

    return {
        load: function() {
            try {
                var data = localStorage.getItem(STORAGE_KEY);
                if (data) {
                    var parsed = JSON.parse(data);
                    return deepMerge(deepClone(defaultInvestigator), parsed);
                }
            } catch (error) {
                console.error('Erro ao carregar dados:', error);
            }
            return deepClone(defaultInvestigator);
        },

        save: function(data) {
            try {
                data.version = STORAGE_VERSION;
                data.lastSaved = new Date().toISOString();
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
                return true;
            } catch (error) {
                console.error('Erro ao salvar dados:', error);
                return false;
            }
        },

        export: function(data) {
            var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = 'investigador_' + (data.character.name || 'sem_nome') + '_' + Date.now() + '.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        },

        import: function(file, callback) {
            var reader = new FileReader();
            reader.onload = function(e) {
                try {
                    var data = JSON.parse(e.target.result);
                    if (typeof data !== 'object' || !data.character) {
                        throw new Error('Formato de arquivo inválido');
                    }
                    var merged = deepMerge(deepClone(defaultInvestigator), data);
                    callback(null, merged);
                } catch (error) {
                    callback(error, null);
                }
            };
            reader.onerror = function() {
                callback(new Error('Erro ao ler arquivo'), null);
            };
            reader.readAsText(file);
        },

        clear: function() {
            localStorage.removeItem(STORAGE_KEY);
        },

        updateField: function(data, path, value) {
            var keys = path.split('.');
            var current = data;
            for (var i = 0; i < keys.length - 1; i++) {
                if (!current[keys[i]]) current[keys[i]] = {};
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = value;
            this.save(data);
        },

        getDefault: function() {
            return deepClone(defaultInvestigator);
        }
    };
})();
