/**
 * Call of Cthulhu - Aplicação Principal
 * Inicialização e coordenação (Versão sem ES6 modules)
 */

var App = (function() {
    var state = {
        investigator: null,
        currentPage: 'personagem'
    };
    
    function init() {
        console.log('🐙 Call of Cthulhu - Ficha de Investigador');
        console.log('📦 Versão: 1.0.0 (Sem ES6 Modules)');
        
        // Carrega dados
        state.investigator = Storage.load();
        
        // Inicializa sistema de dados
        if (typeof Dice !== 'undefined') {
            Dice.init();
            console.log('🎲 Sistema de rolagem inicializado!');
        }
        
        // Configura navegação
        setupNavigation();
        
        // Configura ações globais
        setupGlobalActions();
        
        // Navega para página inicial ou hash atual
        handleRoute();
        
        // Escuta mudanças de hash
        window.addEventListener('hashchange', handleRoute);
        
        console.log('✅ Aplicação inicializada!');
    }
    
    function setupNavigation() {
        var navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                var page = link.getAttribute('data-page');
                window.location.hash = page;
            });
        });
    }
    
    function handleRoute() {
        var hash = window.location.hash.slice(1) || 'personagem';
        var container = document.getElementById('app');
        
        // Atualiza links ativos
        var navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            var page = link.getAttribute('data-page');
            if (page === hash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Animação de saída
        container.classList.add('page-exit');
        
        setTimeout(function() {
            container.classList.remove('page-exit');
            container.classList.add('page-enter');
            
            // Renderiza página
            switch (hash) {
                case 'personagem':
                    Pages.renderPersonagem(container, state.investigator);
                    break;
                case 'pericias':
                    Pages.renderPericias(container, state.investigator);
                    break;
                case 'inventario':
                    Pages.renderInventario(container, state.investigator);
                    break;
                case 'combate':
                    Pages.renderCombate(container, state.investigator);
                    break;
                case 'criacao':
                    Pages.renderCriacao(container, state.investigator, function(newData) {
                        // Callback quando a criação for confirmada
                        if (newData) {
                            state.investigator.attributes = {
                                str: newData.str,
                                con: newData.con,
                                dex: newData.dex,
                                app: newData.app,
                                pow: newData.pow,
                                siz: newData.siz,
                                int: newData.int,
                                edu: newData.edu
                            };
                            state.investigator.derived.luck = {
                                current: newData.luck,
                                starting: newData.luck
                            };
                            // Recalcula valores derivados
                            Calculator.recalcDerived(state.investigator);
                            Storage.save(state.investigator);
                            Utils.showToast('Características aplicadas! Vá para Perícias para continuar.', 'success');
                            window.location.hash = 'pericias';
                        }
                    });
                    break;
                default:
                    Pages.renderPersonagem(container, state.investigator);
            }
            
            state.currentPage = hash;
            
            setTimeout(function() {
                container.classList.remove('page-enter');
            }, 300);
        }, 150);
    }
    
    function setupGlobalActions() {
        var btnExport = document.getElementById('btn-export');
        var btnImport = document.getElementById('btn-import');
        var importFile = document.getElementById('import-file');
        
        // Exportar
        if (btnExport) {
            btnExport.addEventListener('click', function() {
                if (state.investigator) {
                    Storage.export(state.investigator);
                    Utils.showToast('Ficha exportada!', 'success');
                }
            });
        }
        
        // Importar
        if (btnImport && importFile) {
            btnImport.addEventListener('click', function() {
                importFile.click();
            });
            
            importFile.addEventListener('change', function(e) {
                var file = e.target.files && e.target.files[0];
                if (file) {
                    Storage.import(file, function(error, imported) {
                        if (error) {
                            Utils.showToast('Erro ao importar: ' + error.message, 'error');
                        } else {
                            state.investigator = imported;
                            handleRoute();
                            Utils.showToast('Ficha importada com sucesso!', 'success');
                        }
                        importFile.value = '';
                    });
                }
            });
        }
    }
    
    // API Pública
    return {
        init: init,
        getState: function() { return state; }
    };
})();

// Inicia quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    App.init();
});
