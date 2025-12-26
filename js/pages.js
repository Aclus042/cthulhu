/**
 * Call of Cthulhu - Páginas
 * Renderização de todas as páginas da aplicação
 */

var Pages = (function() {
    
    // ========================================
    // PÁGINA PERSONAGEM
    // ========================================
    
    function renderPersonagem(container, data) {
        var profileImage = data.character.profileImage || '';
        
        container.innerHTML = '\
        <div class="page-personagem fade-in">\
            <div class="section-title">\
                <span class="icon">👤</span>\
                <h2>Informações do Investigador</h2>\
            </div>\
            \
            <div class="card card-cosmic">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">📋</span> Dados Básicos</h3>\
                </div>\
                <div class="card-body">\
                    <div class="basic-info-with-profile">\
                        <div class="profile-image-container">\
                            <div class="profile-image-wrapper" id="profile-image-wrapper">\
                                ' + (profileImage ? '<img src="' + profileImage + '" alt="Perfil" class="profile-image">' : '<div class="profile-image-placeholder"><span class="icon">📷</span><span>Clique para adicionar</span></div>') + '\
                                <div class="profile-image-overlay"><span class="icon">✏️</span></div>\
                            </div>\
                            <input type="file" id="profile-image-input" accept="image/jpeg,image/png,image/webp" style="display:none">\
                        </div>\
                        <div class="basic-info">\
                            <div class="form-group">\
                                <label class="form-label" for="char-name">Nome do Investigador</label>\
                                <input type="text" id="char-name" class="form-input" data-field="character.name" \
                                    value="' + Utils.escapeHtml(data.character.name || '') + '" placeholder="Nome completo">\
                            </div>\
                            <div class="form-group">\
                                <label class="form-label">Ocupação</label>\
                                ' + renderOccupationSelector(data) + '\
                            </div>\
                            <div class="form-group">\
                                <label class="form-label" for="char-age">Idade</label>\
                                <input type="number" id="char-age" class="form-input" data-field="character.age" \
                                    value="' + (data.character.age || '') + '" placeholder="Idade" min="15" max="90">\
                            </div>\
                            <div class="form-group">\
                                <label class="form-label" for="char-birthplace">Local de Nascimento</label>\
                                <input type="text" id="char-birthplace" class="form-input" data-field="character.birthplace" \
                                    value="' + Utils.escapeHtml(data.character.birthplace || '') + '" placeholder="Cidade natal">\
                            </div>\
                        </div>\
                    </div>\
                </div>\
            </div>\
            \
            <!-- Modal de Recorte de Imagem -->\
            <div class="crop-modal" id="crop-modal">\
                <div class="crop-modal__content">\
                    <div class="crop-modal__header">\
                        <h3>Ajustar Imagem</h3>\
                        <button class="crop-modal__close" id="crop-modal-close">✕</button>\
                    </div>\
                    <div class="crop-modal__body">\
                        <div class="crop-area" id="crop-area">\
                            <img id="crop-image" src="" alt="Crop" draggable="false">\
                            <div class="crop-overlay">\
                                <div class="crop-overlay__top"></div>\
                                <div class="crop-overlay__middle">\
                                    <div class="crop-overlay__left"></div>\
                                    <div class="crop-window" id="crop-container"></div>\
                                    <div class="crop-overlay__right"></div>\
                                </div>\
                                <div class="crop-overlay__bottom"></div>\
                            </div>\
                        </div>\
                        <div class="crop-zoom-controls">\
                            <button type="button" class="crop-zoom-btn" id="crop-zoom-out" title="Diminuir">−</button>\
                            <div class="crop-zoom-slider-container">\
                                <input type="range" class="crop-zoom-slider" id="crop-zoom-slider" min="0" max="100" value="0">\
                            </div>\
                            <button type="button" class="crop-zoom-btn" id="crop-zoom-in" title="Aumentar">+</button>\
                        </div>\
                        <p class="crop-hint">Arraste a imagem para posicionar</p>\
                    </div>\
                    <div class="crop-modal__footer">\
                        <button class="btn btn-secondary" id="crop-cancel">Cancelar</button>\
                        <button class="btn btn-primary" id="crop-confirm">✓ Salvar</button>\
                    </div>\
                </div>\
            </div>\
            \
            ' + renderOccupationModal() + '\
            \
            <div class="narrative-section">\
                <div class="narrative-section__header">\
                    <span class="icon">📜</span>\
                    <h3>Narrativa do Personagem</h3>\
                    <span class="narrative-section__hint">Clique em um campo para expandir</span>\
                </div>\
                \
                <div class="narrative-grid">\
                    <div class="narrative-column">\
                        ' + renderNarrativeCard('appearance', '🪞', 'Aparência', data.character.appearance, 'Descreva a aparência física...') + '\
                        ' + renderNarrativeCard('ideology', '⚖️', 'Ideologia / Crenças', data.character.ideology, 'Crenças, valores e princípios...') + '\
                        ' + renderNarrativeCard('traits', '🎭', 'Traços de Personalidade', data.character.traits, 'Personalidade, maneirismos, hábitos...') + '\
                        ' + renderNarrativeCard('phobias', '😱', 'Fobias', data.character.phobias, 'Medos irracionais...') + '\
                    </div>\
                    <div class="narrative-column">\
                        ' + renderNarrativeCard('history', '📖', 'História Pessoal', data.character.history, 'Conte a história de vida...') + '\
                        ' + renderNarrativeCard('importantPeople', '👥', 'Pessoas Importantes', data.character.importantPeople, 'Família, amigos, mentores...') + '\
                        ' + renderNarrativeCard('significantPlaces', '🏛️', 'Locais Significativos', data.character.significantPlaces, 'Lugares com significado especial...') + '\
                        ' + renderNarrativeCard('treasuredPossessions', '💎', 'Pertences Queridos', data.character.treasuredPossessions, 'Objetos com valor sentimental...') + '\
                        ' + renderNarrativeCard('manias', '🔄', 'Manias', data.character.manias, 'Comportamentos compulsivos...') + '\
                    </div>\
                </div>\
            </div>\
        </div>';
        
        setupPersonagemEvents(container, data);
    }
    
    function renderNarrativeCard(fieldKey, icon, title, value, placeholder) {
        var hasContent = value && value.trim().length > 0;
        var previewText = hasContent ? value.substring(0, 60) + (value.length > 60 ? '...' : '') : '';
        
        return '\
        <div class="narrative-card' + (hasContent ? ' has-content' : '') + '" data-narrative-field="' + fieldKey + '">\
            <div class="narrative-card__header">\
                <span class="narrative-card__icon">' + icon + '</span>\
                <span class="narrative-card__title">' + title + '</span>\
                <span class="narrative-card__indicator">' + (hasContent ? '✓' : '') + '</span>\
            </div>\
            <div class="narrative-card__preview">' + Utils.escapeHtml(previewText) + '</div>\
            <div class="narrative-card__content">\
                <textarea class="form-textarea narrative-textarea" data-field="character.' + fieldKey + '" \
                    placeholder="' + placeholder + '">' + Utils.escapeHtml(value || '') + '</textarea>\
            </div>\
        </div>';
    }
    
    // ========================================
    // SISTEMA DE OCUPAÇÃO
    // ========================================
    
    function renderOccupationSelector(data) {
        var occupationId = data.character.occupationId || '';
        var occupation = occupationId ? Data.getOccupationById(occupationId) : null;
        var occupationName = occupation ? occupation.name : '';
        var attributes = data.attributes || {};
        
        var pointsInfo = '';
        if (occupation) {
            var points = Data.calculateOccupationPoints(occupation, attributes);
            var formula = occupation.formula;
            var formulaLabel = formula.type === 'choice' ? formula.label : formula.calculation.replace(/\*/g, '×');
            pointsInfo = '<div class="occupation-points-info">\
                <span class="occupation-points-label">Pontos: </span>\
                <span class="occupation-points-formula">' + formulaLabel + '</span>\
                <span class="occupation-points-value">= ' + points + '</span>\
            </div>';
        }
        
        return '\
        <div class="occupation-selector">\
            <button type="button" class="occupation-selector__btn" id="btn-select-occupation">\
                <span class="occupation-selector__text">' + (occupationName || 'Selecionar Ocupação...') + '</span>\
                <span class="occupation-selector__icon">▼</span>\
            </button>\
            ' + pointsInfo + '\
            <input type="hidden" id="char-occupation-id" data-field="character.occupationId" value="' + occupationId + '">\
        </div>';
    }
    
    function renderOccupationModal() {
        var occupations = Data.getAllOccupations();
        
        var occupationCards = '';
        for (var i = 0; i < occupations.length; i++) {
            var occ = occupations[i];
            var formula = occ.formula;
            var formulaLabel = formula.type === 'choice' ? formula.label : formula.calculation.replace(/\*/g, '×');
            var tags = '';
            if (occ.lovecraftian) tags += '<span class="occupation-tag occupation-tag--lovecraft">Lovecraftiana</span>';
            if (occ.modern) tags += '<span class="occupation-tag occupation-tag--modern">Moderna</span>';
            
            // Gerar lista de perícias
            var skillsList = renderOccupationSkillsList(occ);
            
            occupationCards += '\
            <div class="occupation-card" data-occupation-id="' + occ.id + '">\
                <div class="occupation-card__header">\
                    <h4 class="occupation-card__name">' + occ.name + '</h4>\
                    <div class="occupation-card__tags">' + tags + '</div>\
                </div>\
                <div class="occupation-card__body">\
                    <div class="occupation-card__credit">\
                        <span class="label">Crédito:</span>\
                        <span class="value">' + occ.creditMin + '–' + occ.creditMax + '</span>\
                    </div>\
                    <div class="occupation-card__formula">\
                        <span class="label">Pontos:</span>\
                        <span class="value">' + formulaLabel + '</span>\
                    </div>\
                    <div class="occupation-card__skills">\
                        <span class="label">Perícias:</span>\
                        <div class="skills-list">' + skillsList + '</div>\
                    </div>\
                </div>\
            </div>';
        }
        
        return '\
        <div class="occupation-modal" id="occupation-modal">\
            <div class="occupation-modal__content">\
                <div class="occupation-modal__header">\
                    <h3>Selecionar Ocupação</h3>\
                    <input type="text" class="form-input occupation-modal__search" id="occupation-search" placeholder="🔍 Buscar ocupação...">\
                    <button class="occupation-modal__close" id="occupation-modal-close">✕</button>\
                </div>\
                <div class="occupation-modal__body">\
                    <div class="occupation-grid" id="occupation-grid">\
                        ' + occupationCards + '\
                    </div>\
                </div>\
                <div class="occupation-modal__footer">\
                    <button class="btn btn-secondary" id="occupation-cancel">Cancelar</button>\
                    <button class="btn btn-danger" id="occupation-clear">🗑️ Limpar</button>\
                </div>\
            </div>\
        </div>\
        \
        <!-- Modal de Escolha de Perícias Ocupacionais -->\
        <div class="skill-choice-modal" id="skill-choice-modal">\
            <div class="skill-choice-modal__content">\
                <div class="skill-choice-modal__header">\
                    <h3>Escolher Perícias da Ocupação</h3>\
                    <p class="skill-choice-modal__subtitle" id="skill-choice-occupation-name"></p>\
                </div>\
                <div class="skill-choice-modal__body" id="skill-choice-body">\
                    <!-- Slots de escolha serão preenchidos dinamicamente -->\
                </div>\
                <div class="skill-choice-modal__footer">\
                    <button class="btn btn-secondary" id="skill-choice-cancel">Cancelar</button>\
                    <button class="btn btn-primary" id="skill-choice-confirm" disabled>✓ Confirmar</button>\
                </div>\
            </div>\
        </div>';
    }
    
    function renderOccupationSkillsList(occupation) {
        var html = '';
        for (var i = 0; i < occupation.skills.length; i++) {
            var skill = occupation.skills[i];
            if (skill.type === 'fixed') {
                var skillData = Data.getSkillById(skill.id);
                var name = skillData ? skillData.name : skill.id;
                if (skill.specialization) {
                    name += ' (' + skill.specialization + ')';
                }
                html += '<span class="skill-tag skill-tag--fixed">' + name + '</span>';
            } else if (skill.type === 'choice') {
                html += '<span class="skill-tag skill-tag--choice" title="' + skill.label + '">' + skill.label + '</span>';
            } else if (skill.type === 'any') {
                html += '<span class="skill-tag skill-tag--any">' + skill.label + '</span>';
            }
        }
        return html;
    }
    
    function setupPersonagemEvents(container, data) {
        // ========================================
        // SISTEMA DE IMAGEM DE PERFIL
        // ========================================
        var profileWrapper = container.querySelector('#profile-image-wrapper');
        var profileInput = container.querySelector('#profile-image-input');
        var cropModal = container.querySelector('#crop-modal');
        var cropImage = container.querySelector('#crop-image');
        var cropContainer = container.querySelector('#crop-container');
        var cropArea = container.querySelector('#crop-area');
        var cropConfirm = container.querySelector('#crop-confirm');
        var cropCancel = container.querySelector('#crop-cancel');
        var cropModalClose = container.querySelector('#crop-modal-close');
        
        // Estado do crop
        var cropState = {
            scale: 1,
            minScale: 0.5,
            maxScale: 4,
            translateX: 0,
            translateY: 0,
            isDragging: false,
            startX: 0,
            startY: 0,
            imageWidth: 0,
            imageHeight: 0
        };
        
        var cropZoomSlider = container.querySelector('#crop-zoom-slider');
        var cropZoomIn = container.querySelector('#crop-zoom-in');
        var cropZoomOut = container.querySelector('#crop-zoom-out');
        
        // Clicar na imagem/placeholder abre file picker
        if (profileWrapper) {
            profileWrapper.addEventListener('click', function() {
                profileInput.click();
            });
        }
        
        // Quando seleciona arquivo
        if (profileInput) {
            profileInput.addEventListener('change', function(e) {
                var file = e.target.files[0];
                if (!file) return;
                
                // Validar tipo
                if (!file.type.match(/image\/(jpeg|png|webp)/)) {
                    Utils.showToast('Formato inválido. Use JPG, PNG ou WebP.', 'error');
                    return;
                }
                
                // Carregar imagem para crop
                var reader = new FileReader();
                reader.onload = function(event) {
                    cropImage.src = event.target.result;
                    cropImage.onload = function() {
                        cropState.imageWidth = cropImage.naturalWidth;
                        cropState.imageHeight = cropImage.naturalHeight;
                        
                        // Janela de crop é 200x200, calcular escala mínima para cobrir completamente
                        var cropWindowSize = 200;
                        var scaleToFitWidth = cropWindowSize / cropState.imageWidth;
                        var scaleToFitHeight = cropWindowSize / cropState.imageHeight;
                        
                        // Escala mínima: a imagem deve sempre cobrir a janela de crop
                        cropState.minScale = Math.max(scaleToFitWidth, scaleToFitHeight);
                        
                        // Escala inicial: começar na escala mínima (imagem cobrindo exatamente a janela)
                        cropState.scale = cropState.minScale;
                        cropState.maxScale = cropState.minScale * 5; // Permitir zoom até 5x do mínimo
                        
                        // Centralizar imagem
                        cropState.translateX = 0;
                        cropState.translateY = 0;
                        
                        // Atualizar slider de zoom
                        if (cropZoomSlider) {
                            cropZoomSlider.value = 0;
                        }
                        
                        updateCropTransform();
                        cropModal.classList.add('open');
                    };
                };
                reader.readAsDataURL(file);
            });
        }
        
        // Atualizar transformação da imagem
        function updateCropTransform() {
            // Limitar arrasto para que a imagem sempre cubra a janela de crop
            var cropWindowSize = 200;
            var scaledWidth = cropState.imageWidth * cropState.scale;
            var scaledHeight = cropState.imageHeight * cropState.scale;
            
            // Calcular limites de arrasto
            var maxTranslateX = (scaledWidth - cropWindowSize) / 2;
            var maxTranslateY = (scaledHeight - cropWindowSize) / 2;
            
            // Aplicar limites
            cropState.translateX = Math.max(-maxTranslateX, Math.min(maxTranslateX, cropState.translateX));
            cropState.translateY = Math.max(-maxTranslateY, Math.min(maxTranslateY, cropState.translateY));
            
            cropImage.style.transform = 'translate(-50%, -50%) translate(' + cropState.translateX + 'px, ' + cropState.translateY + 'px) scale(' + cropState.scale + ')';
            
            // Atualizar slider de zoom
            if (cropZoomSlider && cropState.maxScale > cropState.minScale) {
                var progress = (cropState.scale - cropState.minScale) / (cropState.maxScale - cropState.minScale) * 100;
                cropZoomSlider.value = progress;
            }
        }
        
        // Função para definir zoom via valor percentual (0-100)
        function setZoomFromPercent(percent) {
            var newScale = cropState.minScale + (percent / 100) * (cropState.maxScale - cropState.minScale);
            newScale = Math.max(cropState.minScale, Math.min(cropState.maxScale, newScale));
            cropState.scale = newScale;
            updateCropTransform();
        }
        
        // Slider de zoom
        if (cropZoomSlider) {
            cropZoomSlider.addEventListener('input', function() {
                setZoomFromPercent(parseFloat(this.value));
            });
        }
        
        // Botões de zoom
        if (cropZoomIn) {
            cropZoomIn.addEventListener('click', function() {
                var step = (cropState.maxScale - cropState.minScale) / 10;
                cropState.scale = Math.min(cropState.maxScale, cropState.scale + step);
                updateCropTransform();
            });
        }
        
        if (cropZoomOut) {
            cropZoomOut.addEventListener('click', function() {
                var step = (cropState.maxScale - cropState.minScale) / 10;
                cropState.scale = Math.max(cropState.minScale, cropState.scale - step);
                updateCropTransform();
            });
        }
        
        // Zoom via scroll
        if (cropArea) {
            cropArea.addEventListener('wheel', function(e) {
                e.preventDefault();
                var delta = e.deltaY > 0 ? -0.1 : 0.1;
                var newScale = cropState.scale + delta;
                
                // Limitar escala (mínimo garante cobertura da janela de crop)
                newScale = Math.max(cropState.minScale, Math.min(cropState.maxScale, newScale));
                cropState.scale = newScale;
                
                updateCropTransform();
            }, { passive: false });
        }
        
        // Arrastar imagem
        if (cropArea) {
            cropArea.addEventListener('mousedown', function(e) {
                // Ignorar se clicou em um handle de resize
                if (e.target.classList.contains('crop-resize-handle')) return;
                
                cropState.isDragging = true;
                cropState.startX = e.clientX - cropState.translateX;
                cropState.startY = e.clientY - cropState.translateY;
                cropArea.style.cursor = 'grabbing';
                e.preventDefault();
            });
            
            document.addEventListener('mousemove', function(e) {
                if (cropState.isDragging) {
                    cropState.translateX = e.clientX - cropState.startX;
                    cropState.translateY = e.clientY - cropState.startY;
                    updateCropTransform();
                }
            });
            
            document.addEventListener('mouseup', function() {
                cropState.isDragging = false;
                if (cropArea) cropArea.style.cursor = 'grab';
            });
            
            // Touch support
            cropArea.addEventListener('touchstart', function(e) {
                // Ignorar se clicou em um handle de resize
                if (e.target.classList.contains('crop-resize-handle')) return;
                
                var touch = e.touches[0];
                cropState.isDragging = true;
                cropState.startX = touch.clientX - cropState.translateX;
                cropState.startY = touch.clientY - cropState.translateY;
                e.preventDefault();
            });
            
            document.addEventListener('touchmove', function(e) {
                if (cropState.isDragging) {
                    var touch = e.touches[0];
                    cropState.translateX = touch.clientX - cropState.startX;
                    cropState.translateY = touch.clientY - cropState.startY;
                    updateCropTransform();
                }
            });
            
            document.addEventListener('touchend', function() {
                cropState.isDragging = false;
            });
        }
        
        // Fechar modal
        function closeCropModal() {
            cropModal.classList.remove('open');
            profileInput.value = '';
        }
        
        if (cropCancel) cropCancel.addEventListener('click', closeCropModal);
        if (cropModalClose) cropModalClose.addEventListener('click', closeCropModal);
        
        // Confirmar crop
        if (cropConfirm) {
            cropConfirm.addEventListener('click', function() {
                // Criar canvas para gerar imagem recortada
                var canvas = document.createElement('canvas');
                var ctx = canvas.getContext('2d');
                var size = 150; // Tamanho final da imagem
                
                canvas.width = size;
                canvas.height = size;
                
                // Calcular posição e escala
                var windowRect = cropContainer.getBoundingClientRect();
                var imgRect = cropImage.getBoundingClientRect();
                
                // Calcular a área visível na janela de crop
                var sourceX = (windowRect.left - imgRect.left) / cropState.scale;
                var sourceY = (windowRect.top - imgRect.top) / cropState.scale;
                var sourceWidth = windowRect.width / cropState.scale;
                var sourceHeight = windowRect.height / cropState.scale;
                
                // Desenhar no canvas
                ctx.drawImage(
                    cropImage,
                    sourceX, sourceY, sourceWidth, sourceHeight,
                    0, 0, size, size
                );
                
                // Converter para base64
                var croppedImage = canvas.toDataURL('image/jpeg', 0.85);
                
                // Salvar nos dados
                data.character.profileImage = croppedImage;
                Storage.save(data);
                
                // Atualizar exibição (manter overlay de edição)
                profileWrapper.innerHTML = '<img src="' + croppedImage + '" alt="Perfil" class="profile-image"><div class="profile-image-overlay"><span class="icon">✏️</span></div>';
                
                // Fechar modal
                closeCropModal();
                Utils.showToast('Imagem de perfil atualizada!', 'success');
            });
        }
        
        // ========================================
        // SISTEMA DE SELEÇÃO DE OCUPAÇÃO
        // ========================================
        var btnSelectOccupation = container.querySelector('#btn-select-occupation');
        var occupationModal = container.querySelector('#occupation-modal');
        var occupationGrid = container.querySelector('#occupation-grid');
        var occupationSearch = container.querySelector('#occupation-search');
        var occupationCancel = container.querySelector('#occupation-cancel');
        var occupationClear = container.querySelector('#occupation-clear');
        var occupationModalClose = container.querySelector('#occupation-modal-close');
        
        function openOccupationModal() {
            if (occupationModal) {
                occupationModal.classList.add('open');
                if (occupationSearch) {
                    occupationSearch.value = '';
                    filterOccupations('');
                    occupationSearch.focus();
                }
            }
        }
        
        function closeOccupationModal() {
            if (occupationModal) {
                occupationModal.classList.remove('open');
            }
        }
        
        function filterOccupations(query) {
            var cards = occupationGrid.querySelectorAll('.occupation-card');
            var q = query.toLowerCase().trim();
            
            cards.forEach(function(card) {
                var name = card.querySelector('.occupation-card__name').textContent.toLowerCase();
                var skills = card.querySelector('.skills-list').textContent.toLowerCase();
                var visible = !q || name.indexOf(q) !== -1 || skills.indexOf(q) !== -1;
                card.style.display = visible ? '' : 'none';
            });
        }
        
        function selectOccupation(occupationId) {
            var occupation = Data.getOccupationById(occupationId);
            if (!occupation) return;
            
            // Verificar se há escolhas pendentes
            var pendingChoices = Data.getOccupationPendingChoices(occupation);
            
            if (pendingChoices.hasChoices) {
                // Abrir modal de escolha de perícias
                openSkillChoiceModal(occupation, pendingChoices);
            } else {
                // Nenhuma escolha necessária, finalizar seleção
                finalizeOccupationSelection(occupation, { choiceSelections: [], anySelections: [] });
            }
        }
        
        function finalizeOccupationSelection(occupation, choices) {
            // Limpar escolhas anteriores
            data.occupationChoices = choices;
            
            // Atualizar dados
            data.character.occupationId = occupation.id;
            data.character.occupation = occupation.name;
            Storage.save(data);
            
            // Atualizar UI
            var selectorBtn = container.querySelector('#btn-select-occupation');
            var selectorText = selectorBtn.querySelector('.occupation-selector__text');
            selectorText.textContent = occupation.name;
            
            // Atualizar info de pontos
            var selector = container.querySelector('.occupation-selector');
            var oldPointsInfo = selector.querySelector('.occupation-points-info');
            if (oldPointsInfo) oldPointsInfo.remove();
            
            var attributes = data.attributes || {};
            var points = Data.calculateOccupationPoints(occupation, attributes);
            var formula = occupation.formula;
            var formulaLabel = formula.type === 'choice' ? formula.label : formula.calculation.replace(/\\*/g, '×');
            
            var pointsDiv = document.createElement('div');
            pointsDiv.className = 'occupation-points-info';
            pointsDiv.innerHTML = '<span class="occupation-points-label">Pontos: </span>' +
                '<span class="occupation-points-formula">' + formulaLabel + '</span>' +
                '<span class="occupation-points-value">= ' + points + '</span>';
            selector.appendChild(pointsDiv);
            
            closeOccupationModal();
            Utils.showToast('Ocupação selecionada: ' + occupation.name, 'success');
        }
        
        function clearOccupation() {
            data.character.occupationId = '';
            data.character.occupation = '';
            // Limpar escolhas de perícias
            data.occupationChoices = { choiceSelections: [], anySelections: [] };
            Storage.save(data);
            
            var selectorBtn = container.querySelector('#btn-select-occupation');
            var selectorText = selectorBtn.querySelector('.occupation-selector__text');
            selectorText.textContent = 'Selecionar Ocupação...';
            
            var selector = container.querySelector('.occupation-selector');
            var oldPointsInfo = selector.querySelector('.occupation-points-info');
            if (oldPointsInfo) oldPointsInfo.remove();
            
            closeOccupationModal();
            Utils.showToast('Ocupação removida', 'info');
        }
        
        // ========================================
        // MODAL DE ESCOLHA DE PERÍCIAS OPCIONAIS
        // ========================================
        var skillChoiceModal = container.querySelector('#skill-choice-modal');
        var skillChoiceBody = container.querySelector('#skill-choice-body');
        var skillChoiceOccName = container.querySelector('#skill-choice-occupation-name');
        var skillChoiceConfirm = container.querySelector('#skill-choice-confirm');
        var skillChoiceCancel = container.querySelector('#skill-choice-cancel');
        var pendingOccupation = null;
        var pendingChoicesData = null;
        var currentSelections = { choiceSelections: [], anySelections: [] };
        
        function openSkillChoiceModal(occupation, pendingChoices) {
            pendingOccupation = occupation;
            pendingChoicesData = pendingChoices;
            currentSelections = { choiceSelections: [], anySelections: [] };
            
            if (skillChoiceOccName) {
                skillChoiceOccName.textContent = occupation.name;
            }
            
            // Renderizar slots de escolha
            renderSkillChoiceSlots(pendingChoices);
            
            closeOccupationModal();
            if (skillChoiceModal) {
                skillChoiceModal.classList.add('open');
            }
            updateSkillChoiceConfirmButton();
        }
        
        function closeSkillChoiceModal() {
            if (skillChoiceModal) {
                skillChoiceModal.classList.remove('open');
            }
            pendingOccupation = null;
            pendingChoicesData = null;
        }
        
        function renderSkillChoiceSlots(pendingChoices) {
            if (!skillChoiceBody) return;
            
            var html = '';
            
            // Mostrar perícias fixas (informativo)
            var fixedSkills = [];
            for (var i = 0; i < pendingOccupation.skills.length; i++) {
                var skill = pendingOccupation.skills[i];
                if (skill.type === 'fixed') {
                    var skillData = Data.getSkillById(skill.id);
                    var name = skillData ? skillData.name : skill.id;
                    if (skill.specialization) {
                        name += ' (' + skill.specialization + ')';
                    }
                    fixedSkills.push(name);
                }
            }
            
            if (fixedSkills.length > 0) {
                html += '<div class="skill-choice-section">\
                    <h4 class="skill-choice-section__title">📌 Perícias Obrigatórias</h4>\
                    <div class="skill-choice-fixed">' + fixedSkills.join(', ') + '</div>\
                </div>';
            }
            
            // Renderizar slots de escolha específica
            for (var j = 0; j < pendingChoices.choiceSlots.length; j++) {
                var slot = pendingChoices.choiceSlots[j];
                html += renderChoiceSlot(slot, j, 'choice');
            }
            
            // Renderizar slots de perícia livre
            for (var k = 0; k < pendingChoices.anySlots.length; k++) {
                var anySlot = pendingChoices.anySlots[k];
                html += renderAnySlot(anySlot, k);
            }
            
            skillChoiceBody.innerHTML = html;
            
            // Adicionar eventos aos selects
            setupSkillChoiceEvents();
        }
        
        function renderChoiceSlot(slot, index, type) {
            var html = '<div class="skill-choice-section">\
                <h4 class="skill-choice-section__title">🎯 ' + slot.label + '</h4>\
                <div class="skill-choice-selects" data-slot-index="' + index + '" data-slot-type="choice" data-count="' + slot.count + '">';
            
            for (var i = 0; i < slot.count; i++) {
                html += '<select class="form-select skill-choice-select" data-choice-index="' + i + '">\
                    <option value="">-- Selecionar --</option>';
                
                for (var j = 0; j < slot.from.length; j++) {
                    var skillId = slot.from[j];
                    var skillData = Data.getSkillById(skillId);
                    var skillName = skillData ? skillData.name : skillId;
                    html += '<option value="' + skillId + '">' + skillName + '</option>';
                }
                
                html += '</select>';
            }
            
            html += '</div></div>';
            return html;
        }
        
        function renderAnySlot(slot, index) {
            // Obter lista de todas as perícias (excluindo as já fixas)
            var allSkills = Data.baseSkills;
            var fixedIds = [];
            for (var i = 0; i < pendingOccupation.skills.length; i++) {
                var skill = pendingOccupation.skills[i];
                if (skill.type === 'fixed' && skill.id) {
                    fixedIds.push(skill.id);
                }
            }
            
            var html = '<div class="skill-choice-section">\
                <h4 class="skill-choice-section__title">✨ ' + slot.label + '</h4>\
                <div class="skill-choice-selects" data-slot-index="' + index + '" data-slot-type="any" data-count="' + slot.count + '">';
            
            for (var j = 0; j < slot.count; j++) {
                html += '<select class="form-select skill-choice-select skill-choice-any" data-any-index="' + j + '">\
                    <option value="">-- Selecionar --</option>';
                
                // Agrupar por categoria
                var categories = Data.skillCategories;
                var sortedCatKeys = Object.keys(categories).sort(function(a, b) {
                    return categories[a].order - categories[b].order;
                });
                
                for (var c = 0; c < sortedCatKeys.length; c++) {
                    var catKey = sortedCatKeys[c];
                    var cat = categories[catKey];
                    var catSkills = allSkills.filter(function(s) { 
                        return s.category === catKey && fixedIds.indexOf(s.id) === -1; 
                    });
                    
                    if (catSkills.length > 0) {
                        html += '<optgroup label="' + cat.name + '">';
                        for (var k = 0; k < catSkills.length; k++) {
                            html += '<option value="' + catSkills[k].id + '">' + catSkills[k].name + '</option>';
                        }
                        html += '</optgroup>';
                    }
                }
                
                html += '</select>';
            }
            
            html += '</div></div>';
            return html;
        }
        
        function setupSkillChoiceEvents() {
            var selects = skillChoiceBody.querySelectorAll('.skill-choice-select');
            selects.forEach(function(select) {
                select.addEventListener('change', function() {
                    updateCurrentSelections();
                    updateSkillChoiceConfirmButton();
                    // Desabilitar opções já selecionadas em outros selects do mesmo slot
                    updateSelectOptions();
                });
            });
        }
        
        function updateSelectOptions() {
            // Dentro de cada slot, desabilitar opções já selecionadas
            var sections = skillChoiceBody.querySelectorAll('.skill-choice-selects');
            sections.forEach(function(section) {
                var selects = section.querySelectorAll('.skill-choice-select');
                var selectedValues = [];
                selects.forEach(function(s) {
                    if (s.value) selectedValues.push(s.value);
                });
                
                selects.forEach(function(s) {
                    var options = s.querySelectorAll('option');
                    options.forEach(function(opt) {
                        if (opt.value && opt.value !== s.value) {
                            opt.disabled = selectedValues.indexOf(opt.value) !== -1;
                        }
                    });
                });
            });
        }
        
        function updateCurrentSelections() {
            currentSelections = { choiceSelections: [], anySelections: [] };
            
            // Coletar choice selections
            var choiceSections = skillChoiceBody.querySelectorAll('[data-slot-type="choice"]');
            choiceSections.forEach(function(section) {
                var selects = section.querySelectorAll('.skill-choice-select');
                selects.forEach(function(s) {
                    if (s.value) {
                        currentSelections.choiceSelections.push(s.value);
                    }
                });
            });
            
            // Coletar any selections
            var anySections = skillChoiceBody.querySelectorAll('[data-slot-type="any"]');
            anySections.forEach(function(section) {
                var selects = section.querySelectorAll('.skill-choice-select');
                selects.forEach(function(s) {
                    if (s.value) {
                        currentSelections.anySelections.push(s.value);
                    }
                });
            });
        }
        
        function updateSkillChoiceConfirmButton() {
            if (!skillChoiceConfirm || !pendingChoicesData) return;
            
            // Calcular total necessário
            var totalChoiceNeeded = 0;
            var totalAnyNeeded = 0;
            
            for (var i = 0; i < pendingChoicesData.choiceSlots.length; i++) {
                totalChoiceNeeded += pendingChoicesData.choiceSlots[i].count;
            }
            for (var j = 0; j < pendingChoicesData.anySlots.length; j++) {
                totalAnyNeeded += pendingChoicesData.anySlots[j].count;
            }
            
            var isComplete = currentSelections.choiceSelections.length >= totalChoiceNeeded &&
                            currentSelections.anySelections.length >= totalAnyNeeded;
            
            skillChoiceConfirm.disabled = !isComplete;
        }
        
        function confirmSkillChoices() {
            if (!pendingOccupation) return;
            finalizeOccupationSelection(pendingOccupation, currentSelections);
            closeSkillChoiceModal();
        }
        
        // Eventos do modal de escolha de perícias
        if (skillChoiceConfirm) {
            skillChoiceConfirm.addEventListener('click', confirmSkillChoices);
        }
        
        if (skillChoiceCancel) {
            skillChoiceCancel.addEventListener('click', closeSkillChoiceModal);
        }
        
        if (skillChoiceModal) {
            skillChoiceModal.addEventListener('click', function(e) {
                if (e.target === skillChoiceModal) {
                    closeSkillChoiceModal();
                }
            });
        }
        
        // Eventos
        if (btnSelectOccupation) {
            btnSelectOccupation.addEventListener('click', openOccupationModal);
        }
        
        if (occupationSearch) {
            occupationSearch.addEventListener('input', function() {
                filterOccupations(this.value);
            });
        }
        
        if (occupationGrid) {
            occupationGrid.addEventListener('click', function(e) {
                var card = e.target.closest('.occupation-card');
                if (card) {
                    var occupationId = card.getAttribute('data-occupation-id');
                    selectOccupation(occupationId);
                }
            });
        }
        
        if (occupationCancel) occupationCancel.addEventListener('click', closeOccupationModal);
        if (occupationModalClose) occupationModalClose.addEventListener('click', closeOccupationModal);
        if (occupationClear) occupationClear.addEventListener('click', clearOccupation);
        
        // Fechar modal ao clicar fora
        if (occupationModal) {
            occupationModal.addEventListener('click', function(e) {
                if (e.target === occupationModal) {
                    closeOccupationModal();
                }
            });
        }
        
        // ========================================
        // EVENTOS DE INPUT PARA SALVAR DADOS
        // ========================================
        var inputs = container.querySelectorAll('[data-field]');
        inputs.forEach(function(input) {
            var eventType = (input.tagName === 'TEXTAREA') ? 'input' : 'change';
            var handler = Utils.debounce(function() {
                var field = input.getAttribute('data-field');
                Storage.updateField(data, field, input.value);
                
                // Atualizar indicador de conteúdo nos cards narrativos
                if (input.classList.contains('narrative-textarea')) {
                    var card = input.closest('.narrative-card');
                    var indicator = card.querySelector('.narrative-card__indicator');
                    var preview = card.querySelector('.narrative-card__preview');
                    var hasContent = input.value && input.value.trim().length > 0;
                    
                    card.classList.toggle('has-content', hasContent);
                    indicator.textContent = hasContent ? '✓' : '';
                    
                    // Atualizar preview
                    if (hasContent) {
                        var previewText = input.value.substring(0, 60) + (input.value.length > 60 ? '...' : '');
                        preview.textContent = previewText;
                    } else {
                        preview.textContent = '';
                    }
                }
            }, 500);
            input.addEventListener(eventType, handler);
        });
        
        // Sistema de expansão dos cards narrativos
        var narrativeCards = container.querySelectorAll('.narrative-card');
        narrativeCards.forEach(function(card) {
            var header = card.querySelector('.narrative-card__header');
            var textarea = card.querySelector('.narrative-textarea');
            
            // Clique no header expande/colapsa
            header.addEventListener('click', function(e) {
                // Fechar outros cards abertos
                narrativeCards.forEach(function(otherCard) {
                    if (otherCard !== card && otherCard.classList.contains('expanded')) {
                        otherCard.classList.remove('expanded');
                    }
                });
                
                // Toggle este card
                card.classList.toggle('expanded');
                
                // Focar no textarea se expandiu
                if (card.classList.contains('expanded')) {
                    setTimeout(function() {
                        textarea.focus();
                    }, 250);
                }
            });
            
            // Fechar ao clicar fora
            textarea.addEventListener('blur', function(e) {
                // Delay para permitir clique em outro card
                setTimeout(function() {
                    if (!card.contains(document.activeElement)) {
                        card.classList.remove('expanded');
                    }
                }, 150);
            });
        });
    }
    
    // ========================================
    // PÁGINA PERÍCIAS
    // ========================================
    
    function renderPericias(container, data) {
        if (!data.skills) data.skills = {};
        if (!data.customSkills) data.customSkills = [];
        if (!data.occupationChoices) data.occupationChoices = { choiceSelections: [], anySelections: [] };
        
        var attributes = data.attributes || {};
        var derived = data.derived || {};
        
        // Calcular pontos de ocupação baseado na ocupação selecionada
        var occupation = data.character && data.character.occupationId ? 
            Data.getOccupationById(data.character.occupationId) : null;
        var occupationPoints = occupation ? 
            Data.calculateOccupationPoints(occupation, attributes) : 
            Calculator.calcOccupationPoints(attributes.edu || 0);
        var occupationFormula = occupation && occupation.formula ? 
            (occupation.formula.type === 'choice' ? occupation.formula.label : occupation.formula.calculation.replace(/\\*/g, '×')) : 
            'EDU × 4';
        // Passa as escolhas do jogador para obter apenas as perícias efetivamente ocupacionais
        var occupationSkillIds = occupation ? Data.getOccupationSkillIds(occupation, data.occupationChoices) : [];
        
        container.innerHTML = '\
        <div class="page-pericias fade-in">\
            <div class="section-title">\
                <span class="icon">📊</span>\
                <h2>Atributos e Perícias</h2>\
            </div>\
            \
            <div class="card card-cosmic">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">💪</span> Características (Atributos)</h3>\
                    <button class="btn btn-secondary btn-sm" id="btn-recalc" title="Recalcular valores derivados">🔄 Recalcular</button>\
                </div>\
                <div class="card-body">\
                    <div class="attributes-container">\
                        ' + renderAttributeBox('FOR', 'str', attributes.str) + '\
                        ' + renderAttributeBox('CON', 'con', attributes.con) + '\
                        ' + renderAttributeBox('TAM', 'siz', attributes.siz) + '\
                        ' + renderAttributeBox('DES', 'dex', attributes.dex) + '\
                        ' + renderAttributeBox('INT', 'int', attributes.int) + '\
                        ' + renderAttributeBox('POD', 'pow', attributes.pow) + '\
                        ' + renderAttributeBox('EDU', 'edu', attributes.edu) + '\
                        ' + renderAttributeBox('APA', 'app', attributes.app) + '\
                    </div>\
                </div>\
            </div>\
            \
            <div class="card">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">📈</span> Valores Derivados</h3>\
                </div>\
                <div class="card-body">\
                    <div class="derived-stats">\
                        <div class="stat-box stat-box-hp">\
                            <span class="stat-box-label">Pontos de Vida</span>\
                            <div class="stat-box-value">\
                                <input type="number" class="form-input form-input-number" id="hp-current" \
                                    data-field="derived.hp.current" value="' + (derived.hp ? derived.hp.current : 0) + '" min="0">\
                                <span class="stat-box-separator">/</span>\
                                <span id="hp-max">' + (derived.hp ? derived.hp.max : 0) + '</span>\
                            </div>\
                        </div>\
                        <div class="stat-box stat-box-mp">\
                            <span class="stat-box-label">Pontos de Magia</span>\
                            <div class="stat-box-value">\
                                <input type="number" class="form-input form-input-number" id="mp-current" \
                                    data-field="derived.mp.current" value="' + (derived.mp ? derived.mp.current : 0) + '" min="0">\
                                <span class="stat-box-separator">/</span>\
                                <span id="mp-max">' + (derived.mp ? derived.mp.max : 0) + '</span>\
                            </div>\
                        </div>\
                        <div class="stat-box stat-box-sanity">\
                            <span class="stat-box-label">Sanidade</span>\
                            <div class="stat-box-value">\
                                <input type="number" class="form-input form-input-number" id="san-current" \
                                    data-field="derived.sanity.current" value="' + (derived.sanity ? derived.sanity.current : 0) + '" min="0">\
                                <span class="stat-box-separator">/</span>\
                                <span id="san-max">' + (derived.sanity ? derived.sanity.max : 99) + '</span>\
                            </div>\
                        </div>\
                        <div class="stat-box stat-box-luck">\
                            <span class="stat-box-label">Sorte</span>\
                            <div class="stat-box-value">\
                                <input type="number" class="form-input form-input-number" id="luck-current" \
                                    data-field="derived.luck.current" value="' + (derived.luck ? derived.luck.current : 0) + '" min="0" max="99">\
                            </div>\
                        </div>\
                        <div class="stat-box">\
                            <span class="stat-box-label">Movimento</span>\
                            <div class="stat-box-value" id="move-value">' + (derived.move || 8) + '</div>\
                        </div>\
                        <div class="stat-box">\
                            <span class="stat-box-label">Bônus de Dano</span>\
                            <div class="stat-box-value" id="db-value">' + (derived.damageBonus || '0') + '</div>\
                        </div>\
                        <div class="stat-box">\
                            <span class="stat-box-label">Build</span>\
                            <div class="stat-box-value" id="build-value">' + (derived.build || 0) + '</div>\
                        </div>\
                        <div class="stat-box">\
                            <span class="stat-box-label">Esquiva</span>\
                            <div class="stat-box-value" id="dodge-value">' + (derived.dodge || 0) + '</div>\
                            <div class="stat-box-sub">\
                                <span>½ ' + Calculator.calcHalf(derived.dodge || 0) + '</span>\
                                <span>⅕ ' + Calculator.calcFifth(derived.dodge || 0) + '</span>\
                            </div>\
                        </div>\
                    </div>\
                </div>\
            </div>\
            \
            <div class="card">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">🎯</span> Distribuição de Pontos</h3>\
                </div>\
                <div class="card-body">\
                    <div class="points-mode-selector">\
                        <div class="points-mode-btn" id="mode-occupation" data-mode="occupation">\
                            <div class="points-mode-info">\
                                <span class="points-mode-label">Pontos de Ocupação</span>\
                                <span class="points-mode-formula">' + occupationFormula + ' = ' + occupationPoints + '</span>\
                            </div>\
                            <span class="points-mode-value" id="occupation-remaining">' + (occupationPoints - (data.points ? data.points.occupationSpent : 0)) + '</span>\
                            <span class="points-mode-badge">Ativo</span>\
                        </div>\
                        <div class="points-mode-btn" id="mode-hobby" data-mode="hobby">\
                            <div class="points-mode-info">\
                                <span class="points-mode-label">Pontos de Hobby</span>\
                                <span class="points-mode-formula">INT × 2 = ' + Calculator.calcHobbyPoints(attributes.int || 0) + '</span>\
                            </div>\
                            <span class="points-mode-value" id="hobby-remaining">' + (Calculator.calcHobbyPoints(attributes.int || 0) - (data.points ? data.points.hobbySpent : 0)) + '</span>\
                            <span class="points-mode-badge">Ativo</span>\
                        </div>\
                    </div>\
                    ' + (occupation ? '<div class="occupation-skills-hint"><span class="icon">📌</span> Ocupação: <strong>' + occupation.name + '</strong> — Perícias ocupacionais destacadas em dourado</div>' : '<div class="occupation-skills-hint occupation-skills-hint--warning"><span class="icon">⚠️</span> Nenhuma ocupação selecionada. Vá em <em>Personagem</em> para escolher.</div>') + '\
                    <div class="points-mode-hint" id="points-hint">\
                        <span class="icon">💡</span> Selecione um modo acima e use os controles +/- nas perícias para distribuir pontos automaticamente.\
                    </div>\
                </div>\
            </div>\
            \
            <div class="card card-skills">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">📚</span> Perícias</h3>\
                    <div class="skills-header-actions">\
                        <button class="btn btn-ghost btn-sm" id="btn-expand-all" title="Expandir todas">📂 Expandir</button>\
                        <button class="btn btn-ghost btn-sm" id="btn-collapse-all" title="Recolher todas">📁 Recolher</button>\
                        <input type="text" class="form-input form-input-sm" id="skill-search" placeholder="🔍 Buscar perícia...">\
                    </div>\
                </div>\
                <div class="card-body card-body--skills">\
                    <div class="skills-accordion-container" id="skills-container">\
                        ' + renderSkills(data, occupationSkillIds) + '\
                    </div>\
                </div>\
            </div>\
            \
            <div class="card">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">✨</span> Perícias Personalizadas</h3>\
                </div>\
                <div class="card-body">\
                    <div class="add-skill-form">\
                        <input type="text" class="form-input" id="custom-skill-name" placeholder="Nome da perícia">\
                        <input type="number" class="form-input form-input-number" id="custom-skill-base" placeholder="Base" min="0" max="99" value="1">\
                        <button class="btn btn-primary" id="btn-add-custom-skill">+ Adicionar</button>\
                    </div>\
                    <div class="skills-container" id="custom-skills-container">\
                        ' + renderCustomSkills(data) + '\
                    </div>\
                </div>\
            </div>\
        </div>';
        
        setupPericiasEvents(container, data);
    }
    
    function renderAttributeBox(label, key, value) {
        var val = value || 0;
        return '\
            <div class="attribute-box" data-attr-key="' + key + '">\
                <span class="attr-name">' + label + '</span>\
                <div class="attr-control" data-attr="' + key + '">\
                    <button type="button" class="attr-control__btn attr-control__btn--decrease" data-action="decrease" ' + (val <= 0 ? 'disabled' : '') + '>−</button>\
                    <input type="number" class="attr-control__value" value="' + val + '" min="0" max="99">\
                    <button type="button" class="attr-control__btn attr-control__btn--increase" data-action="increase" ' + (val >= 99 ? 'disabled' : '') + '>+</button>\
                </div>\
                <div class="attr-derived">\
                    <span class="attr-half">' + Calculator.calcHalf(val) + '</span>\
                    <span class="attr-fifth">' + Calculator.calcFifth(val) + '</span>\
                </div>\
            </div>';
    }
    
    function renderSkills(data, occupationSkillIds) {
        var attributes = data.attributes || {};
        var categories = Data.skillCategories;
        var html = '';
        occupationSkillIds = occupationSkillIds || [];
        
        // Ordenar categorias pela propriedade 'order'
        var sortedCategories = Object.keys(categories).sort(function(a, b) {
            return categories[a].order - categories[b].order;
        });
        
        // Agrupar skills por categoria
        var skillsByCategory = {};
        Data.baseSkills.forEach(function(skill) {
            if (!skillsByCategory[skill.category]) {
                skillsByCategory[skill.category] = [];
            }
            skillsByCategory[skill.category].push(skill);
        });
        
        // Renderizar cada categoria como accordion
        sortedCategories.forEach(function(catKey) {
            var cat = categories[catKey];
            var skills = skillsByCategory[catKey] || [];
            if (skills.length === 0) return;
            
            // Contar skills melhoradas e ocupacionais
            var improvedCount = 0;
            var occupationalCount = 0;
            skills.forEach(function(skill) {
                var base = Data.getSkillBase(skill.id, attributes);
                var savedValue = (data.skills && data.skills[skill.id] !== undefined) ? data.skills[skill.id] : base;
                var current = Math.max(savedValue, base);
                if (current > base) improvedCount++;
                if (occupationSkillIds.indexOf(skill.id) !== -1) occupationalCount++;
            });
            
            html += '\
            <div class="skill-accordion" data-category="' + catKey + '">\
                <button class="skill-accordion__header" type="button" aria-expanded="false">\
                    <div class="skill-accordion__title">\
                        <span class="skill-accordion__icon">' + cat.icon + '</span>\
                        <span class="skill-accordion__name">' + cat.name + '</span>\
                    </div>\
                    <div class="skill-accordion__meta">\
                        <span class="skill-accordion__count">' + skills.length + ' perícias</span>\
                        ' + (occupationalCount > 0 ? '<span class="skill-accordion__occupational" title="Perícias ocupacionais">📌 ' + occupationalCount + '</span>' : '') + '\
                        ' + (improvedCount > 0 ? '<span class="skill-accordion__improved">' + improvedCount + ' ✓</span>' : '') + '\
                        <span class="skill-accordion__chevron">▼</span>\
                    </div>\
                </button>\
                <div class="skill-accordion__content">\
                    <div class="skill-accordion__grid">';
            
            // Renderizar cada skill dentro da categoria
            skills.forEach(function(skill) {
                var base = Data.getSkillBase(skill.id, attributes);
                var savedValue = (data.skills && data.skills[skill.id] !== undefined) ? data.skills[skill.id] : base;
                var current = Math.max(savedValue, base);
                var improved = current > base;
                var isOccupational = occupationSkillIds.indexOf(skill.id) !== -1;
                
                html += '\
                        <div class="skill-row ' + (improved ? 'improved' : '') + (skill.uncommon ? ' uncommon' : '') + (isOccupational ? ' occupational' : '') + '" data-skill-id="' + skill.id + '" data-occupational="' + isOccupational + '">\
                            <div class="skill-row__name">\
                                ' + (isOccupational ? '<span class="skill-row__occ-badge" title="Perícia Ocupacional">📌</span>' : '') + '\
                                <span class="skill-row__title">' + skill.name + '</span>\
                                <span class="skill-row__base">' + base + '%</span>\
                            </div>\
                            <div class="skill-row__values">\
                                <div class="skill-control" data-skill="' + skill.id + '" data-base="' + base + '">\
                                    <button type="button" class="skill-control__btn skill-control__btn--decrease" data-action="decrease" ' + (current <= base ? 'disabled' : '') + '>−</button>\
                                    <input type="number" class="skill-control__value" value="' + current + '" min="' + base + '" max="99">\
                                    <button type="button" class="skill-control__btn skill-control__btn--increase" data-action="increase">+</button>\
                                </div>\
                                <div class="skill-row__derived">\
                                    <span class="skill-row__half" title="Difícil">' + Calculator.calcHalf(current) + '</span>\
                                    <span class="skill-row__extreme" title="Extremo">' + Calculator.calcFifth(current) + '</span>\
                                </div>\
                            </div>\
                        </div>';
            });
            
            html += '\
                    </div>\
                </div>\
            </div>';
        });
        
        return html;
    }
    
    function renderCustomSkills(data) {
        if (!data.customSkills || data.customSkills.length === 0) {
            return '<p class="text-muted">Nenhuma perícia personalizada adicionada.</p>';
        }
        
        var html = '';
        data.customSkills.forEach(function(skill, index) {
            var savedValue = skill.value !== undefined ? skill.value : skill.base;
            var current = Math.max(savedValue, skill.base); // Nunca abaixo do base
            var improved = current > skill.base;
            
            html += '\
            <div class="skill-item ' + (improved ? 'improved' : '') + '" data-custom-index="' + index + '">\
                <div class="skill-name">\
                    <span>' + Utils.escapeHtml(skill.name) + '</span>\
                    <span class="skill-base">Base: ' + skill.base + '%</span>\
                </div>\
                <div class="skill-values">\
                    <div class="skill-control" data-custom-skill="' + index + '" data-base="' + skill.base + '">\
                        <button type="button" class="skill-control__btn skill-control__btn--decrease" data-action="decrease" ' + (current <= skill.base ? 'disabled' : '') + '>−</button>\
                        <input type="number" class="skill-control__value" value="' + current + '" min="' + skill.base + '" max="99">\
                        <button type="button" class="skill-control__btn skill-control__btn--increase" data-action="increase">+</button>\
                    </div>\
                    <div class="skill-derived">\
                        <span class="skill-hard">' + Calculator.calcHalf(current) + '</span>\
                        <span class="skill-extreme">' + Calculator.calcFifth(current) + '</span>\
                    </div>\
                    <button class="btn btn-ghost btn-sm" data-remove-custom="' + index + '" title="Remover">🗑️</button>\
                </div>\
            </div>';
        });
        
        return html;
    }
    
    function setupPericiasEvents(container, data) {
        // Estado do modo ativo (occupation ou hobby)
        var activeMode = null;
        
        // Inicializar estrutura de pontos se não existir
        if (!data.points) {
            data.points = { occupationSpent: 0, hobbySpent: 0 };
        }
        
        // ========================================
        // SISTEMA DE ACCORDION
        // ========================================
        
        var accordionHeaders = container.querySelectorAll('.skill-accordion__header');
        accordionHeaders.forEach(function(header) {
            header.addEventListener('click', function() {
                var accordion = header.closest('.skill-accordion');
                var content = accordion.querySelector('.skill-accordion__content');
                var isOpen = accordion.classList.contains('open');
                
                // Toggle do accordion
                accordion.classList.toggle('open', !isOpen);
                header.setAttribute('aria-expanded', !isOpen);
                
                // Animação suave
                if (!isOpen) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = '0';
                }
            });
        });
        
        // Botões expandir/recolher todas
        var btnExpandAll = container.querySelector('#btn-expand-all');
        var btnCollapseAll = container.querySelector('#btn-collapse-all');
        
        if (btnExpandAll) {
            btnExpandAll.addEventListener('click', function() {
                var allAccordions = container.querySelectorAll('.skill-accordion');
                allAccordions.forEach(function(accordion) {
                    var content = accordion.querySelector('.skill-accordion__content');
                    var header = accordion.querySelector('.skill-accordion__header');
                    accordion.classList.add('open');
                    header.setAttribute('aria-expanded', 'true');
                    content.style.maxHeight = content.scrollHeight + 'px';
                });
            });
        }
        
        if (btnCollapseAll) {
            btnCollapseAll.addEventListener('click', function() {
                var allAccordions = container.querySelectorAll('.skill-accordion');
                allAccordions.forEach(function(accordion) {
                    var content = accordion.querySelector('.skill-accordion__content');
                    var header = accordion.querySelector('.skill-accordion__header');
                    accordion.classList.remove('open');
                    header.setAttribute('aria-expanded', 'false');
                    content.style.maxHeight = '0';
                });
            });
        }
        
        // Busca de perícias - expande a categoria e filtra
        var skillSearch = container.querySelector('#skill-search');
        if (skillSearch) {
            skillSearch.addEventListener('input', function() {
                var query = this.value.toLowerCase().trim();
                var allRows = container.querySelectorAll('.skill-row');
                var allAccordions = container.querySelectorAll('.skill-accordion');
                
                if (query === '') {
                    // Mostrar todos e manter estado do accordion
                    allRows.forEach(function(row) {
                        row.style.display = '';
                        row.classList.remove('search-highlight');
                    });
                    return;
                }
                
                // Filtrar perícias
                allAccordions.forEach(function(accordion) {
                    var content = accordion.querySelector('.skill-accordion__content');
                    var header = accordion.querySelector('.skill-accordion__header');
                    var rows = accordion.querySelectorAll('.skill-row');
                    var hasMatch = false;
                    
                    rows.forEach(function(row) {
                        var skillName = row.querySelector('.skill-row__title').textContent.toLowerCase();
                        if (skillName.indexOf(query) !== -1) {
                            row.style.display = '';
                            row.classList.add('search-highlight');
                            hasMatch = true;
                        } else {
                            row.style.display = 'none';
                            row.classList.remove('search-highlight');
                        }
                    });
                    
                    // Expandir accordion se tiver match
                    if (hasMatch) {
                        accordion.classList.add('open');
                        header.setAttribute('aria-expanded', 'true');
                        content.style.maxHeight = content.scrollHeight + 'px';
                    }
                });
            });
        }
        
        // ========================================
        // SISTEMA DE MODO ATIVO
        // ========================================
        
        var modeOccupation = container.querySelector('#mode-occupation');
        var modeHobby = container.querySelector('#mode-hobby');
        var pointsHint = container.querySelector('#points-hint');
        
        function setActiveMode(mode) {
            activeMode = mode;
            
            // Atualiza visual dos botões
            modeOccupation.classList.toggle('active', mode === 'occupation');
            modeHobby.classList.toggle('active', mode === 'hobby');
            
            // Mostra dica contextual
            if (pointsHint) {
                pointsHint.classList.toggle('visible', mode !== null);
                if (mode === 'occupation') {
                    pointsHint.innerHTML = '<span class="icon">🎯</span> Modo <strong>Ocupação</strong> ativo — Ajuste as perícias e os pontos serão subtraídos automaticamente.';
                } else if (mode === 'hobby') {
                    pointsHint.innerHTML = '<span class="icon">🎨</span> Modo <strong>Hobby</strong> ativo — Ajuste as perícias e os pontos serão subtraídos automaticamente.';
                }
            }
            
            // Atualiza estado dos botões de incremento
            updateIncrementButtons();
        }
        
        function getAvailablePoints(mode) {
            var attributes = data.attributes || {};
            var points = data.points || {};
            
            if (mode === 'occupation') {
                // Calcular pontos de ocupação baseado na ocupação selecionada
                var occupation = data.character && data.character.occupationId ? 
                    Data.getOccupationById(data.character.occupationId) : null;
                var occTotal = occupation ? 
                    Data.calculateOccupationPoints(occupation, attributes) : 
                    Calculator.calcOccupationPoints(attributes.edu || 0);
                return occTotal - (points.occupationSpent || 0);
            } else if (mode === 'hobby') {
                var hobbyTotal = Calculator.calcHobbyPoints(attributes.int || 0);
                return hobbyTotal - (points.hobbySpent || 0);
            }
            return 0;
        }
        
        function spendPoint(mode) {
            if (!data.points) data.points = { occupationSpent: 0, hobbySpent: 0 };
            
            if (mode === 'occupation') {
                data.points.occupationSpent = (data.points.occupationSpent || 0) + 1;
            } else if (mode === 'hobby') {
                data.points.hobbySpent = (data.points.hobbySpent || 0) + 1;
            }
        }
        
        function refundPoint(mode) {
            if (!data.points) data.points = { occupationSpent: 0, hobbySpent: 0 };
            
            if (mode === 'occupation') {
                data.points.occupationSpent = Math.max(0, (data.points.occupationSpent || 0) - 1);
            } else if (mode === 'hobby') {
                data.points.hobbySpent = Math.max(0, (data.points.hobbySpent || 0) - 1);
            }
        }
        
        function updateIncrementButtons() {
            var available = activeMode ? getAvailablePoints(activeMode) : 0;
            var allSkillControls = container.querySelectorAll('.skill-control');
            
            allSkillControls.forEach(function(control) {
                var increaseBtn = control.querySelector('.skill-control__btn--increase');
                var decreaseBtn = control.querySelector('.skill-control__btn--decrease');
                var valueInput = control.querySelector('.skill-control__value');
                var base = parseInt(control.getAttribute('data-base')) || 0;
                var currentValue = parseInt(valueInput.value) || 0;
                var isBlocked = activeMode === null || available <= 0;
                
                // Adiciona classe locked ao controle inteiro
                control.classList.toggle('locked', activeMode === null);
                
                if (increaseBtn) {
                    increaseBtn.classList.toggle('blocked', isBlocked);
                    
                    if (isBlocked && activeMode !== null) {
                        increaseBtn.title = 'Sem pontos disponíveis';
                    } else if (activeMode === null) {
                        increaseBtn.title = 'Selecione um modo de pontos primeiro';
                    } else {
                        increaseBtn.title = '';
                    }
                }
                
                // Bloqueia decremento quando não há modo ativo OU quando está na base
                if (decreaseBtn) {
                    var canDecrease = activeMode !== null && currentValue > base;
                    decreaseBtn.disabled = !canDecrease;
                    
                    if (activeMode === null) {
                        decreaseBtn.title = 'Selecione um modo de pontos primeiro';
                    } else if (currentValue <= base) {
                        decreaseBtn.title = 'Valor já está na base';
                    } else {
                        decreaseBtn.title = '';
                    }
                }
                
                // Bloqueia input quando não há modo ativo
                if (valueInput) {
                    valueInput.readOnly = (activeMode === null);
                    if (activeMode === null) {
                        valueInput.title = 'Selecione Ocupação ou Hobby para editar';
                    } else {
                        valueInput.title = 'Clique para editar diretamente';
                    }
                }
            });
            
            // Atualiza estados visuais dos modos
            var occAvailable = getAvailablePoints('occupation');
            var hobbyAvailable = getAvailablePoints('hobby');
            
            modeOccupation.classList.toggle('depleted', occAvailable <= 0);
            modeHobby.classList.toggle('depleted', hobbyAvailable <= 0);
        }
        
        // Eventos de clique nos modos
        if (modeOccupation) {
            modeOccupation.addEventListener('click', function() {
                if (getAvailablePoints('occupation') <= 0 && activeMode !== 'occupation') {
                    Utils.showToast('Pontos de Ocupação esgotados!', 'warning');
                    return;
                }
                setActiveMode(activeMode === 'occupation' ? null : 'occupation');
            });
        }
        
        if (modeHobby) {
            modeHobby.addEventListener('click', function() {
                if (getAvailablePoints('hobby') <= 0 && activeMode !== 'hobby') {
                    Utils.showToast('Pontos de Hobby esgotados!', 'warning');
                    return;
                }
                setActiveMode(activeMode === 'hobby' ? null : 'hobby');
            });
        }
        
        // ========================================
        // ATRIBUTOS - Controles +/-
        // ========================================
        
        var attrControls = container.querySelectorAll('.attr-control');
        attrControls.forEach(function(control) {
            var decreaseBtn = control.querySelector('[data-action="decrease"]');
            var increaseBtn = control.querySelector('[data-action="increase"]');
            var valueInput = control.querySelector('.attr-control__value');
            var attrKey = control.getAttribute('data-attr');
            
            function updateDerived(value) {
                var box = control.closest('.attribute-box');
                box.querySelector('.attr-half').textContent = Calculator.calcHalf(value);
                box.querySelector('.attr-fifth').textContent = Calculator.calcFifth(value);
                
                // Atualiza pontos quando EDU ou INT mudam
                if (attrKey === 'edu' || attrKey === 'int') {
                    updatePointsDisplay(container, data);
                    updateIncrementButtons();
                }
                
                // Atualiza sanidade máxima quando POD muda
                if (attrKey === 'pow') {
                    var mythosValue = data.skills && data.skills.cthulhu_mythos || 0;
                    var newMaxSan = Calculator.calcMaxSanity(value, mythosValue);
                    
                    // Atualiza no display
                    var sanMaxEl = container.querySelector('#san-max');
                    if (sanMaxEl) {
                        sanMaxEl.textContent = newMaxSan;
                        sanMaxEl.classList.add('flash-up');
                        setTimeout(function() { sanMaxEl.classList.remove('flash-up'); }, 300);
                    }
                    
                    // Atualiza nos dados
                    if (!data.derived) data.derived = {};
                    if (!data.derived.sanity) data.derived.sanity = {};
                    data.derived.sanity.max = newMaxSan;
                    
                    // Limita sanidade atual ao novo máximo
                    var sanCurrentEl = container.querySelector('[data-field="derived.sanity.current"]');
                    if (sanCurrentEl) {
                        var currentSan = parseInt(sanCurrentEl.value) || 0;
                        if (currentSan > newMaxSan) {
                            sanCurrentEl.value = newMaxSan;
                            data.derived.sanity.current = newMaxSan;
                            Utils.showToast('Sanidade reduzida ao novo máximo: ' + newMaxSan, 'warning');
                        }
                    }
                }
            }
            
            function setValue(newValue) {
                // Limita entre 0 e 99
                if (newValue < 0) newValue = 0;
                if (newValue > 99) newValue = 99;
                
                valueInput.value = newValue;
                
                if (!data.attributes) data.attributes = {};
                data.attributes[attrKey] = newValue;
                
                updateDerived(newValue);
                
                // Atualiza estado dos botões
                decreaseBtn.disabled = newValue <= 0;
                increaseBtn.disabled = newValue >= 99;
            }
            
            // Botão de decremento
            decreaseBtn.addEventListener('click', function() {
                var current = parseInt(valueInput.value) || 0;
                if (current <= 0) return;
                
                valueInput.classList.add('flash-down');
                setTimeout(function() { valueInput.classList.remove('flash-down'); }, 300);
                
                setValue(current - 1);
            });
            
            // Botão de incremento
            increaseBtn.addEventListener('click', function() {
                var current = parseInt(valueInput.value) || 0;
                if (current >= 99) return;
                
                valueInput.classList.add('flash-up');
                setTimeout(function() { valueInput.classList.remove('flash-up'); }, 300);
                
                setValue(current + 1);
            });
            
            // Edição direta
            var valueBeforeEdit = parseInt(valueInput.value) || 0;
            
            valueInput.addEventListener('focus', function() {
                valueBeforeEdit = parseInt(valueInput.value) || 0;
                valueInput.select();
            });
            
            valueInput.addEventListener('change', function() {
                var newValue = parseInt(valueInput.value) || 0;
                
                // Limita entre 0 e 99
                if (newValue < 0) newValue = 0;
                if (newValue > 99) newValue = 99;
                
                var diff = newValue - valueBeforeEdit;
                
                if (diff !== 0) {
                    valueInput.classList.add(diff > 0 ? 'flash-up' : 'flash-down');
                    setTimeout(function() { 
                        valueInput.classList.remove('flash-up', 'flash-down'); 
                    }, 300);
                }
                
                setValue(newValue);
                valueBeforeEdit = newValue;
            });
        });
        
        // ========================================
        // VALORES DERIVADOS
        // ========================================
        
        var derivedInputs = container.querySelectorAll('[data-field^="derived"]');
        derivedInputs.forEach(function(input) {
            input.addEventListener('change', function() {
                var field = input.getAttribute('data-field');
                var value = parseInt(input.value) || 0;
                Storage.updateField(data, field, value);
            });
        });
        
        // Recalcular
        var btnRecalc = container.querySelector('#btn-recalc');
        if (btnRecalc) {
            btnRecalc.addEventListener('click', function() {
                Calculator.recalcDerived(data);

                renderPericias(container, data);
                Utils.showToast('Valores recalculados!', 'success');
            });
        }
        
        // ========================================
        // CONTROLES DE PERÍCIA (+/-)
        // ========================================
        
        function setupSkillControl(controlElement, isCustom) {
            var decreaseBtn = controlElement.querySelector('[data-action="decrease"]');
            var increaseBtn = controlElement.querySelector('[data-action="increase"]');
            var valueInput = controlElement.querySelector('.skill-control__value');
            var base = parseInt(controlElement.getAttribute('data-base')) || 0;
            
            var skillId = controlElement.getAttribute('data-skill');
            var customIndex = controlElement.getAttribute('data-custom-skill');
            
            function getCurrentValue() {
                return parseInt(valueInput.value) || 0;
            }
            
            function setValue(newValue) {
                valueInput.value = newValue;
                
                // Atualiza dados
                if (skillId) {
                    if (!data.skills) data.skills = {};
                    data.skills[skillId] = newValue;
                    
                    // Se for Mythos de Cthulhu, atualiza sanidade máxima
                    if (skillId === 'cthulhu_mythos') {
                        var pow = data.attributes && data.attributes.pow || 0;
                        var newMaxSan = Calculator.calcMaxSanity(pow, newValue);
                        
                        // Atualiza no display
                        var sanMaxEl = container.querySelector('#san-max');
                        if (sanMaxEl) {
                            sanMaxEl.textContent = newMaxSan;
                            sanMaxEl.classList.add('flash-up');
                            setTimeout(function() { sanMaxEl.classList.remove('flash-up'); }, 300);
                        }
                        
                        // Atualiza nos dados
                        if (!data.derived) data.derived = {};
                        if (!data.derived.sanity) data.derived.sanity = {};
                        data.derived.sanity.max = newMaxSan;
                        
                        // Limita sanidade atual ao novo máximo
                        var sanCurrentEl = container.querySelector('[data-field="derived.sanity.current"]');
                        if (sanCurrentEl) {
                            var currentSan = parseInt(sanCurrentEl.value) || 0;
                            if (currentSan > newMaxSan) {
                                sanCurrentEl.value = newMaxSan;
                                data.derived.sanity.current = newMaxSan;
                                Utils.showToast('Sanidade reduzida ao novo máximo: ' + newMaxSan, 'warning');
                            }
                        }
                    }
                } else if (customIndex !== null) {
                    var idx = parseInt(customIndex);
                    if (data.customSkills && data.customSkills[idx]) {
                        data.customSkills[idx].value = newValue;
                    }
                }
                
                // Atualiza valores derivados - suporta .skill-row e .skill-item
                var item = controlElement.closest('.skill-row') || controlElement.closest('.skill-item');
                if (item) {
                    // Tenta ambos formatos de classe
                    var halfEl = item.querySelector('.skill-row__half') || item.querySelector('.skill-hard');
                    var extremeEl = item.querySelector('.skill-row__extreme') || item.querySelector('.skill-extreme');
                    
                    if (halfEl) halfEl.textContent = Calculator.calcHalf(newValue);
                    if (extremeEl) extremeEl.textContent = Calculator.calcFifth(newValue);
                    
                    // Atualiza visual de melhoria
                    if (newValue > base) {
                        item.classList.add('improved');
                    } else {
                        item.classList.remove('improved');
                    }
                }
                
                // Atualiza estado do botão de decremento
                decreaseBtn.disabled = newValue <= base;
                

            }
            
            // Botão de decremento (-)
            decreaseBtn.addEventListener('click', function() {
                // Verifica se há modo ativo
                if (!activeMode) {
                    Utils.showToast('Selecione Ocupação ou Hobby primeiro!', 'warning');
                    
                    // Destaca os botões de modo
                    modeOccupation.style.animation = 'none';
                    modeHobby.style.animation = 'none';
                    setTimeout(function() {
                        modeOccupation.style.animation = 'glowPulse 0.5s ease-out 2';
                        modeHobby.style.animation = 'glowPulse 0.5s ease-out 2';
                    }, 10);
                    return;
                }
                
                var current = getCurrentValue();
                if (current <= base) return;
                
                // Devolve ponto ao pool ativo
                refundPoint(activeMode);
                updatePointsDisplay(container, data);
                updateIncrementButtons();
                
                // Animação de feedback
                valueInput.classList.add('flash-down');
                setTimeout(function() { valueInput.classList.remove('flash-down'); }, 300);
                
                setValue(current - 1);
            });
            
            // Botão de incremento (+)
            increaseBtn.addEventListener('click', function() {
                // Verifica se há modo ativo
                if (!activeMode) {
                    Utils.showToast('Selecione Ocupação ou Hobby primeiro!', 'warning');
                    
                    // Destaca os botões de modo
                    modeOccupation.style.animation = 'none';
                    modeHobby.style.animation = 'none';
                    setTimeout(function() {
                        modeOccupation.style.animation = 'glowPulse 0.5s ease-out 2';
                        modeHobby.style.animation = 'glowPulse 0.5s ease-out 2';
                    }, 10);
                    return;
                }
                
                // Verifica se há pontos disponíveis
                var available = getAvailablePoints(activeMode);
                if (available <= 0) {
                    var modeName = activeMode === 'occupation' ? 'Ocupação' : 'Hobby';
                    Utils.showToast('Sem pontos de ' + modeName + ' disponíveis!', 'warning');
                    
                    // Sugere trocar de modo
                    var otherMode = activeMode === 'occupation' ? 'hobby' : 'occupation';
                    var otherAvailable = getAvailablePoints(otherMode);
                    if (otherAvailable > 0) {
                        var otherName = otherMode === 'occupation' ? 'Ocupação' : 'Hobby';
                        Utils.showToast('Tente usar pontos de ' + otherName + '.', 'info');
                    }
                    return;
                }
                
                var current = getCurrentValue();
                if (current >= 99) return;
                
                // Gasta ponto do pool ativo
                spendPoint(activeMode);
                updatePointsDisplay(container, data);
                updateIncrementButtons();
                
                // Animação de feedback
                valueInput.classList.add('flash-up');
                setTimeout(function() { valueInput.classList.remove('flash-up'); }, 300);
                
                setValue(current + 1);
            });
            
            // Guarda valor antes da edição
            var valueBeforeEdit = getCurrentValue();
            
            valueInput.addEventListener('focus', function() {
                // Bloqueia foco se não há modo ativo
                if (!activeMode) {
                    valueInput.blur();
                    Utils.showToast('Selecione Ocupação ou Hobby primeiro!', 'warning');
                    
                    // Destaca os botões de modo
                    modeOccupation.style.animation = 'none';
                    modeHobby.style.animation = 'none';
                    setTimeout(function() {
                        modeOccupation.style.animation = 'glowPulse 0.5s ease-out 2';
                        modeHobby.style.animation = 'glowPulse 0.5s ease-out 2';
                    }, 10);
                    return;
                }
                
                valueBeforeEdit = getCurrentValue();
                valueInput.select();
            });
            
            // Edição direta do valor
            valueInput.addEventListener('change', function() {
                var desiredValue = parseInt(valueInput.value) || 0;
                var oldValue = valueBeforeEdit;
                
                // Limita ao range válido
                if (desiredValue < base) desiredValue = base;
                if (desiredValue > 99) desiredValue = 99;
                
                // Calcula diferença de pontos desejada
                var desiredDiff = desiredValue - oldValue;
                var actualDiff = desiredDiff;
                var newValue = desiredValue;
                
                if (desiredDiff > 0) {
                    // Tentando aumentar - verifica pontos disponíveis
                    if (!activeMode) {
                        Utils.showToast('Selecione Ocupação ou Hobby para aumentar!', 'warning');
                        valueInput.value = oldValue;
                        return;
                    }
                    
                    var available = getAvailablePoints(activeMode);
                    
                    // Limita ao máximo disponível
                    if (desiredDiff > available) {
                        actualDiff = available;
                        newValue = oldValue + available;
                        
                        if (available === 0) {
                            Utils.showToast('Sem pontos disponíveis!', 'warning');
                        } else {
                            Utils.showToast('Limitado a ' + available + ' pontos disponíveis.', 'info');
                        }
                    }
                    
                    // Gasta os pontos necessários
                    for (var i = 0; i < actualDiff; i++) {
                        spendPoint(activeMode);
                    }
                    updatePointsDisplay(container, data);
                    updateIncrementButtons();
                    
                } else if (desiredDiff < 0) {
                    // Tentando diminuir - verifica se há modo ativo
                    if (!activeMode) {
                        Utils.showToast('Selecione Ocupação ou Hobby primeiro!', 'warning');
                        valueInput.value = oldValue;
                        return;
                    }
                    
                    // Devolvendo pontos
                    for (var j = 0; j < Math.abs(actualDiff); j++) {
                        refundPoint(activeMode);
                    }
                    updatePointsDisplay(container, data);
                    updateIncrementButtons();
                }
                
                // Animação de feedback
                if (actualDiff !== 0) {
                    valueInput.classList.add(actualDiff > 0 ? 'flash-up' : 'flash-down');
                    setTimeout(function() { 
                        valueInput.classList.remove('flash-up', 'flash-down'); 
                    }, 300);
                }
                
                setValue(newValue);
                
                // Atualiza valor para próxima edição
                valueBeforeEdit = newValue;
            });
        }
        
        // Inicializa controles de perícias base
        var skillControls = container.querySelectorAll('.skill-control[data-skill]');
        skillControls.forEach(function(control) {
            setupSkillControl(control, false);
        });
        
        // ========================================
        // CLICK-TO-ROLL: PERÍCIAS
        // ========================================
        
        var skillRows = container.querySelectorAll('.skill-row');
        skillRows.forEach(function(row) {
            var nameEl = row.querySelector('.skill-row__title');
            if (nameEl) {
                nameEl.classList.add('rollable-skill');
                nameEl.title = 'Clique para rolar';
                nameEl.style.cursor = 'pointer';
                
                nameEl.addEventListener('click', function(e) {
                    e.stopPropagation();
                    
                    var skillId = row.getAttribute('data-skill-id');
                    var skill = Data.getSkillById(skillId);
                    if (!skill) return;
                    
                    var valueInput = row.querySelector('.skill-control__value');
                    var skillValue = parseInt(valueInput.value) || 0;
                    
                    // Rola o teste usando o sistema Dice
                    if (typeof Dice !== 'undefined') {
                        var result = Dice.rollTest({
                            name: skill.name,
                            target: skillValue,
                            bonusDice: Dice.getBonusDice(),
                            type: 'skill'
                        });
                        
                        // Exibe o resultado
                        Dice.showResultBox(result);
                        
                        // Efeito visual
                        nameEl.classList.add('rolling');
                        setTimeout(function() { nameEl.classList.remove('rolling'); }, 300);
                    }
                });
            }
        });
        
        // ========================================
        // CLICK-TO-ROLL: ATRIBUTOS
        // ========================================
        
        var attrBoxes = container.querySelectorAll('.attribute-box');
        attrBoxes.forEach(function(box) {
            var attrName = box.querySelector('.attr-name');
            if (attrName) {
                attrName.classList.add('rollable-attr');
                attrName.title = 'Clique para rolar';
                attrName.style.cursor = 'pointer';
                
                attrName.addEventListener('click', function(e) {
                    e.stopPropagation();
                    
                    var attrKey = box.getAttribute('data-attr-key');
                    var attrLabel = attrName.textContent;
                    var valueInput = box.querySelector('.attr-control__value');
                    var attrValue = parseInt(valueInput.value) || 0;
                    
                    // Rola o teste usando o sistema Dice
                    if (typeof Dice !== 'undefined') {
                        var result = Dice.rollTest({
                            name: attrLabel,
                            target: attrValue,
                            bonusDice: Dice.getBonusDice(),
                            type: 'attribute'
                        });
                        
                        // Exibe o resultado
                        Dice.showResultBox(result);
                        
                        // Efeito visual
                        attrName.classList.add('rolling');
                        setTimeout(function() { attrName.classList.remove('rolling'); }, 300);
                    }
                });
            }
        });

        // ========================================
        // PERÍCIAS PERSONALIZADAS
        // ========================================
        
        var btnAddCustom = container.querySelector('#btn-add-custom-skill');
        if (btnAddCustom) {
            btnAddCustom.addEventListener('click', function() {
                var nameInput = container.querySelector('#custom-skill-name');
                var baseInput = container.querySelector('#custom-skill-base');
                
                var name = nameInput.value.trim();
                var base = parseInt(baseInput.value) || 1;
                
                if (!name) {
                    Utils.showToast('Digite um nome para a perícia', 'warning');
                    return;
                }
                
                if (!data.customSkills) data.customSkills = [];
                data.customSkills.push({ name: name, base: base, value: base });

                
                nameInput.value = '';
                baseInput.value = '1';
                
                container.querySelector('#custom-skills-container').innerHTML = renderCustomSkills(data);
                setupCustomSkillEvents(container, data, activeMode, getAvailablePoints, spendPoint, refundPoint, updatePointsDisplay, updateIncrementButtons, modeOccupation, modeHobby);
                
                Utils.showToast('Perícia adicionada!', 'success');
            });
        }
        
        setupCustomSkillEvents(container, data, activeMode, getAvailablePoints, spendPoint, refundPoint, updatePointsDisplay, updateIncrementButtons, modeOccupation, modeHobby);
        
        // Inicializa display de pontos
        updatePointsDisplay(container, data);
        updateIncrementButtons();
    }
    
    function setupCustomSkillEvents(container, data, activeMode, getAvailablePoints, spendPoint, refundPoint, updatePointsDisplay, updateIncrementButtons, modeOccupation, modeHobby) {
        // Controles de perícias personalizadas
        var customControls = container.querySelectorAll('.skill-control[data-custom-skill]');
        customControls.forEach(function(controlElement) {
            var decreaseBtn = controlElement.querySelector('[data-action="decrease"]');
            var increaseBtn = controlElement.querySelector('[data-action="increase"]');
            var valueInput = controlElement.querySelector('.skill-control__value');
            var base = parseInt(controlElement.getAttribute('data-base')) || 0;
            var customIndex = controlElement.getAttribute('data-custom-skill');
            
            function getCurrentValue() {
                return parseInt(valueInput.value) || 0;
            }
            
            function setValue(newValue) {
                valueInput.value = newValue;
                
                var idx = parseInt(customIndex);
                if (data.customSkills && data.customSkills[idx]) {
                    data.customSkills[idx].value = newValue;
                }
                
                var item = controlElement.closest('.skill-item');
                item.querySelector('.skill-hard').textContent = Calculator.calcHalf(newValue);
                item.querySelector('.skill-extreme').textContent = Calculator.calcFifth(newValue);
                
                if (newValue > base) {
                    item.classList.add('improved');
                } else {
                    item.classList.remove('improved');
                }
                
                decreaseBtn.disabled = newValue <= base;

            }
            
            decreaseBtn.addEventListener('click', function() {
                var current = getCurrentValue();
                if (current <= base) return;
                
                // Nota: para perícias personalizadas, devolvemos para o modo que estava ativo
                // Como não rastreamos qual pool foi usado, apenas decrementamos
                
                valueInput.classList.add('flash-down');
                setTimeout(function() { valueInput.classList.remove('flash-down'); }, 300);
                
                setValue(current - 1);
            });
            
            increaseBtn.addEventListener('click', function() {
                if (typeof getAvailablePoints !== 'function') return;
                
                var current = getCurrentValue();
                if (current >= 99) return;
                
                valueInput.classList.add('flash-up');
                setTimeout(function() { valueInput.classList.remove('flash-up'); }, 300);
                
                setValue(current + 1);
            });
        });
        
        // Remoção
        var removeButtons = container.querySelectorAll('[data-remove-custom]');
        removeButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var index = parseInt(btn.getAttribute('data-remove-custom'));
                if (data.customSkills) {
                    data.customSkills.splice(index, 1);

                    container.querySelector('#custom-skills-container').innerHTML = renderCustomSkills(data);
                    setupCustomSkillEvents(container, data, activeMode, getAvailablePoints, spendPoint, refundPoint, updatePointsDisplay, updateIncrementButtons, modeOccupation, modeHobby);
                }
            });
        });
    }
    
    function updatePointsDisplay(container, data) {
        var attributes = data.attributes || {};
        var points = data.points || {};
        
        // Calcular pontos de ocupação baseado na ocupação selecionada
        var occupation = data.character && data.character.occupationId ? 
            Data.getOccupationById(data.character.occupationId) : null;
        var occTotal = occupation ? 
            Data.calculateOccupationPoints(occupation, attributes) : 
            Calculator.calcOccupationPoints(attributes.edu || 0);
        var occRemaining = occTotal - (points.occupationSpent || 0);
        
        var hobbyTotal = Calculator.calcHobbyPoints(attributes.int || 0);
        var hobbyRemaining = hobbyTotal - (points.hobbySpent || 0);
        
        var occDisplay = container.querySelector('#occupation-remaining');
        var hobbyDisplay = container.querySelector('#hobby-remaining');
        
        if (occDisplay) {
            // Animação de mudança de valor
            occDisplay.classList.add('updating');
            setTimeout(function() { occDisplay.classList.remove('updating'); }, 300);
            
            occDisplay.textContent = occRemaining;
        }
        if (hobbyDisplay) {
            hobbyDisplay.classList.add('updating');
            setTimeout(function() { hobbyDisplay.classList.remove('updating'); }, 300);
            
            hobbyDisplay.textContent = hobbyRemaining;
        }
        
        // Atualiza fórmulas
        var occFormula = container.querySelector('#mode-occupation .points-mode-formula');
        var hobbyFormula = container.querySelector('#mode-hobby .points-mode-formula');
        
        if (occFormula) {
            var occupationFormula = occupation && occupation.formula ? 
                (occupation.formula.type === 'choice' ? occupation.formula.label : occupation.formula.calculation.replace(/\*/g, '×')) : 
                'EDU × 4';
            occFormula.textContent = occupationFormula + ' = ' + occTotal;
        }
        if (hobbyFormula) {
            hobbyFormula.textContent = 'INT × 2 = ' + hobbyTotal;
        }
    }
    
    // ========================================
    // PÁGINA INVENTÁRIO
    // ========================================
    
    // Helper para obter ícone da categoria
    function getCategoryIcon(categoryId) {
        if (!categoryId) return '📦';
        var cat = Data.inventoryCategories[categoryId];
        return cat ? cat.icon : '📦';
    }
    
    function renderInventario(container, data) {
        // Inicializa inventário se não existir
        if (!data.inventory) {
            data.inventory = { items: [], weapons: [] };
        }
        
        container.innerHTML = '\
        <div class="page-inventario fade-in">\
            <div class="section-title">\
                <span class="icon">🎒</span>\
                <h2>Inventário</h2>\
            </div>\
            \
            <div class="inventory-page-layout">\
                <!-- BLOCO 1: Inventário do Personagem -->\
                <section class="inventory-section">\
                    <div class="inventory-section__header">\
                        <h3 class="inventory-section__title">\
                            <span class="icon">📦</span>\
                            Meus Itens\
                        </h3>\
                        <span class="inventory-section__count" id="inventory-count">0 itens</span>\
                    </div>\
                    <div class="inventory-cards-container" id="player-inventory">\
                        ' + renderPlayerInventory(data) + '\
                    </div>\
                </section>\
                \
                <!-- BLOCO 2: Biblioteca de Itens -->\
                <section class="library-section">\
                    <div class="library-section__header">\
                        <h3 class="library-section__title">\
                            <span class="icon">📚</span>\
                            Biblioteca\
                        </h3>\
                    </div>\
                    <div class="library-accordion-wrapper" id="library-accordion">\
                        ' + renderLibraryAccordion() + '\
                    </div>\
                </section>\
            </div>\
        </div>';
        
        setupInventarioEvents(container, data);
    }
    
    // Renderiza os cards do inventário do personagem
    function renderPlayerInventory(data) {
        var items = data.inventory.items || [];
        var weapons = data.inventory.weapons || [];
        var allItems = [];
        
        // Combina itens e armas
        items.forEach(function(item, index) {
            allItems.push({
                data: item,
                index: index,
                type: 'item'
            });
        });
        
        weapons.forEach(function(weapon, index) {
            allItems.push({
                data: weapon,
                index: index,
                type: 'weapon'
            });
        });
        
        if (allItems.length === 0) {
            return '\
            <div class="inventory-empty">\
                <div class="inventory-empty__icon">📦</div>\
                <p class="inventory-empty__text">Inventário vazio</p>\
                <p class="inventory-empty__hint">Adicione itens da Biblioteca abaixo</p>\
            </div>';
        }
        
        var html = '<div class="inventory-cards-grid">';
        
        allItems.forEach(function(entry) {
            var item = entry.data;
            var isWeapon = entry.type === 'weapon';
            var categoryName = isWeapon ? 'Arma' : (Data.inventoryCategories[item.category] ? Data.inventoryCategories[item.category].name : 'Item');
            var price = item.cost || '-';
            var icon = isWeapon ? '⚔️' : getCategoryIcon(item.category);
            
            html += '\
            <div class="inventory-card" data-type="' + entry.type + '" data-index="' + entry.index + '">\
                <div class="inventory-card__icon">' + icon + '</div>\
                <div class="inventory-card__content">\
                    <span class="inventory-card__name">' + Utils.escapeHtml(item.name) + '</span>\
                    <span class="inventory-card__category">' + categoryName + '</span>\
                </div>\
                <div class="inventory-card__price">' + price + '</div>\
                <button class="inventory-card__remove" data-remove-type="' + entry.type + '" data-remove-index="' + entry.index + '" title="Remover">\
                    ✕\
                </button>\
            </div>';
        });
        
        html += '</div>';
        return html;
    }
    
    // Renderiza o accordion da biblioteca usando as 11 categorias oficiais
    function renderLibraryAccordion() {
        var html = '';
        
        // Usa as 11 categorias oficiais do inventário
        var categories = Data.inventoryCategories;
        var sortedCats = Object.keys(categories).sort(function(a, b) {
            return categories[a].order - categories[b].order;
        });
        
        // Renderiza cada categoria (mesmo se vazia, para mostrar estrutura)
        sortedCats.forEach(function(catKey) {
            var cat = categories[catKey];
            var items = Data.getItemsByCategory(catKey);
            
            // Categoria da biblioteca - mostra mesmo se vazia
            html += '\
            <div class="library-accordion" data-category="' + catKey + '">\
                <button class="library-accordion__trigger">\
                    <span class="library-accordion__icon">' + cat.icon + '</span>\
                    <span class="library-accordion__name">' + cat.name + '</span>\
                    <span class="library-accordion__count">' + items.length + '</span>\
                    <span class="library-accordion__chevron">▼</span>\
                </button>\
                <div class="library-accordion__panel">';
            
            if (items.length === 0) {
                html += '\
                    <div class="library-empty-category">\
                        <span class="library-empty-icon">📭</span>\
                        <span class="library-empty-text">Aguardando dados</span>\
                    </div>';
            } else {
                html += '<div class="library-items-list">';
                
                items.forEach(function(item) {
                    // Verifica se é uma arma (tem campo damage) - terá detalhes expandidos
                    var isWeapon = item.damage && (catKey === 'armas_comuns' || catKey === 'armas_combate' || catKey === 'pistolas' || catKey === 'rifles' || catKey === 'espingardas' || catKey === 'submetralhadoras' || catKey === 'metralhadoras' || catKey === 'explosivos');
                    
                    if (isWeapon) {
                        html += '\
                        <div class="library-weapon-row" data-item-id="' + item.id + '">\
                            <div class="library-weapon-row__summary">\
                                <span class="library-weapon-row__name">' + Utils.escapeHtml(item.name) + '</span>\
                                <span class="library-weapon-row__damage">' + item.damage + '</span>\
                                <button class="library-weapon-row__add" data-add-item="' + item.id + '" title="Adicionar ao inventário">+</button>\
                                <span class="library-weapon-row__expand">›</span>\
                            </div>\
                            <div class="library-weapon-row__details">\
                                <div class="weapon-details-grid">\
                                    ' + (item.skill ? '<div class="weapon-detail"><span class="label">Perícia</span><span class="value">' + item.skill + '</span></div>' : '') + '\
                                    <div class="weapon-detail"><span class="label">Dano</span><span class="value damage">' + item.damage + '</span></div>\
                                    ' + (item.range ? '<div class="weapon-detail"><span class="label">Alcance</span><span class="value">' + item.range + '</span></div>' : '') + '\
                                    ' + (item.base ? '<div class="weapon-detail"><span class="label">Base</span><span class="value">' + item.base + '</span></div>' : '') + '\
                                    ' + (item.attacks ? '<div class="weapon-detail"><span class="label">Usos por Rodada</span><span class="value">' + item.attacks + '</span></div>' : '') + '\
                                    ' + (item.ammo && item.ammo !== '—' ? '<div class="weapon-detail"><span class="label">Munição na Arma</span><span class="value">' + item.ammo + '</span></div>' : '') + '\
                                    ' + (item.cost && item.cost !== '—' ? '<div class="weapon-detail"><span class="label">Custo</span><span class="value price">' + item.cost + '</span></div>' : '') + '\
                                    ' + (item.malfunction && item.malfunction !== '—' ? '<div class="weapon-detail"><span class="label">Defeito Comum na Era</span><span class="value">' + item.malfunction + '</span></div>' : '') + '\
                                </div>\
                            </div>\
                        </div>';
                    } else {
                        // Item comum (não-arma)
                        html += '\
                        <div class="library-item-row" data-item-id="' + item.id + '">\
                            <span class="library-item-row__name">' + Utils.escapeHtml(item.name) + '</span>\
                            <span class="library-item-row__price">' + (item.cost || '-') + '</span>\
                            <button class="library-item-row__add" data-add-item="' + item.id + '" title="Adicionar ao inventário">+</button>\
                        </div>';
                    }
                });
                
                html += '</div>';
            }
            
            html += '\
                </div>\
            </div>';
        });
        
        return html;
    }
    
    // Setup de eventos do inventário
    function setupInventarioEvents(container, data) {
        var playerInventory = container.querySelector('#player-inventory');
        var libraryAccordion = container.querySelector('#library-accordion');
        
        // Função para atualizar o inventário
        function updateInventory() {
            playerInventory.innerHTML = renderPlayerInventory(data);
            updateInventoryCount();
            setupRemoveButtons();
        }
        
        // Atualiza contagem de itens
        function updateInventoryCount() {
            var count = (data.inventory.items ? data.inventory.items.length : 0) + 
                       (data.inventory.weapons ? data.inventory.weapons.length : 0);
            var countEl = container.querySelector('#inventory-count');
            if (countEl) {
                countEl.textContent = count + (count === 1 ? ' item' : ' itens');
            }
        }
        
        // Setup dos botões de remover
        function setupRemoveButtons() {
            var removeButtons = playerInventory.querySelectorAll('.inventory-card__remove');
            removeButtons.forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    var type = btn.getAttribute('data-remove-type');
                    var index = parseInt(btn.getAttribute('data-remove-index'));
                    
                    if (type === 'weapon' && data.inventory.weapons) {
                        data.inventory.weapons.splice(index, 1);
                    } else if (type === 'item' && data.inventory.items) {
                        data.inventory.items.splice(index, 1);
                    }
                    
                    updateInventory();
                    Utils.showToast('Item removido', 'info');
                });
            });
        }
        
        // Accordion - apenas uma categoria aberta por vez
        var accordionTriggers = libraryAccordion.querySelectorAll('.library-accordion__trigger');
        accordionTriggers.forEach(function(trigger) {
            trigger.addEventListener('click', function() {
                var accordion = trigger.closest('.library-accordion');
                var isOpen = accordion.classList.contains('open');
                
                // Fecha todos os outros
                var allAccordions = libraryAccordion.querySelectorAll('.library-accordion');
                allAccordions.forEach(function(acc) {
                    acc.classList.remove('open');
                });
                
                // Toggle o atual
                if (!isOpen) {
                    accordion.classList.add('open');
                }
            });
        });
        
        // Expansão de armas (clique na linha)
        var weaponRows = libraryAccordion.querySelectorAll('.library-weapon-row');
        weaponRows.forEach(function(row) {
            var summary = row.querySelector('.library-weapon-row__summary');
            summary.addEventListener('click', function(e) {
                // Ignora se clicou no botão de adicionar
                if (e.target.closest('.library-weapon-row__add')) return;
                
                var isExpanded = row.classList.contains('expanded');
                
                // Fecha outras armas expandidas
                weaponRows.forEach(function(r) {
                    r.classList.remove('expanded');
                });
                
                // Toggle atual
                if (!isExpanded) {
                    row.classList.add('expanded');
                }
            });
        });
        
        // Adicionar item ao inventário (itens comuns e armas)
        var addItemButtons = libraryAccordion.querySelectorAll('[data-add-item]');
        addItemButtons.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var itemId = btn.getAttribute('data-add-item');
                var item = Data.getItemById(itemId);
                
                if (item) {
                    var itemCopy = JSON.parse(JSON.stringify(item));
                    
                    // Verifica se é uma arma (tem campo damage)
                    var isWeapon = itemCopy.damage && (
                        itemCopy.category === 'armas_comuns' || 
                        itemCopy.category === 'armas_combate' || 
                        itemCopy.category === 'pistolas' || 
                        itemCopy.category === 'rifles' || 
                        itemCopy.category === 'espingardas' || 
                        itemCopy.category === 'submetralhadoras' || 
                        itemCopy.category === 'metralhadoras' || 
                        itemCopy.category === 'explosivos'
                    );
                    
                    if (isWeapon) {
                        // Adiciona em weapons
                        if (!data.inventory.weapons) data.inventory.weapons = [];
                        
                        // Mapeia skill do item para skillId do sistema
                        itemCopy.skill = mapWeaponSkill(itemCopy.skill || itemCopy.category);
                        
                        // Se tiver munição, inicializa munição atual
                        if (itemCopy.ammo && itemCopy.ammo !== '-' && itemCopy.ammo !== '—') {
                            var ammoMatch = String(itemCopy.ammo).match(/(\d+)/);
                            itemCopy.currentAmmo = ammoMatch ? parseInt(ammoMatch[1]) : 0;
                        }
                        
                        data.inventory.weapons.push(itemCopy);
                    } else {
                        // Adiciona em items
                        if (!data.inventory.items) data.inventory.items = [];
                        data.inventory.items.push(itemCopy);
                    }
                    
                    updateInventory();
                    Utils.showToast(item.name + ' adicionado!', 'success');
                }
            });
        });
        
        // Mapeia a perícia do item para o ID do sistema de perícias
        function mapWeaponSkill(skillText) {
            if (!skillText) return 'fighting_brawl';
            
            var skillLower = skillText.toLowerCase();
            
            // Armas de Fogo
            if (skillLower.indexOf('pistola') !== -1 || skillLower.indexOf('pst') !== -1 || skillLower.indexOf('revólver') !== -1) {
                return 'firearms_handgun';
            }
            if (skillLower.indexOf('rifle') !== -1 || skillLower.indexOf('espingarda') !== -1) {
                return 'firearms_rifle';
            }
            if (skillLower.indexOf('smt') !== -1 || skillLower.indexOf('submetralhadora') !== -1) {
                return 'firearms_smg';
            }
            if (skillLower.indexOf('mt') !== -1 || skillLower.indexOf('metralhadora') !== -1) {
                return 'firearms_mg';
            }
            if (skillLower.indexOf('arco') !== -1) {
                return 'firearms_bow';
            }
            
            // Arremessar
            if (skillLower.indexOf('arremessar') !== -1) {
                return 'throw';
            }
            
            // Lutar
            if (skillLower.indexOf('espada') !== -1) {
                return 'fighting_sword';
            }
            if (skillLower.indexOf('machado') !== -1) {
                return 'fighting_axe';
            }
            if (skillLower.indexOf('mangual') !== -1) {
                return 'fighting_flail';
            }
            if (skillLower.indexOf('garrote') !== -1) {
                return 'fighting_garrote';
            }
            if (skillLower.indexOf('lança') !== -1) {
                return 'fighting_spear';
            }
            if (skillLower.indexOf('chicote') !== -1) {
                return 'fighting_whip';
            }
            
            // Briga como padrão para lutar
            if (skillLower.indexOf('briga') !== -1 || skillLower.indexOf('lutar') !== -1) {
                return 'fighting_brawl';
            }
            
            // Padrão
            return 'fighting_brawl';
        }
        
        // Setup inicial
        updateInventoryCount();
        setupRemoveButtons();
    }
    
    // ========================================
    // PÁGINA COMBATE
    // ========================================
    
    function renderCombate(container, data) {
        var derived = data.derived || {};
        var attributes = data.attributes || {};
        var weapons = data.inventory ? data.inventory.weapons : [];
        
        container.innerHTML = '\
        <div class="page-combate fade-in">\
            <div class="section-title">\
                <span class="icon">⚔️</span>\
                <h2>Combate</h2>\
            </div>\
            \
            <div class="card card-cosmic">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">🎯</span> Estatísticas de Combate</h3>\
                </div>\
                <div class="card-body">\
                    <div class="combat-stats">\
                        <div class="combat-stat-box highlight">\
                            <div class="combat-stat-label">Pontos de Vida</div>\
                            <div class="combat-stat-value">' + (derived.hp ? derived.hp.current : 0) + '<span style="font-size: 0.6em; opacity: 0.6;">/' + (derived.hp ? derived.hp.max : 0) + '</span></div>\
                        </div>\
                        <div class="combat-stat-box">\
                            <div class="combat-stat-label">Bônus de Dano</div>\
                            <div class="combat-stat-value">' + (derived.damageBonus || '0') + '</div>\
                        </div>\
                        <div class="combat-stat-box">\
                            <div class="combat-stat-label">Build</div>\
                            <div class="combat-stat-value">' + (derived.build || 0) + '</div>\
                        </div>\
                        <div class="combat-stat-box">\
                            <div class="combat-stat-label">Esquiva</div>\
                            <div class="combat-stat-value">' + (derived.dodge || 0) + '%</div>\
                            <div class="combat-stat-derived">\
                                <span class="badge badge-warning">½ ' + Calculator.calcHalf(derived.dodge || 0) + '</span>\
                                <span class="badge badge-danger">⅕ ' + Calculator.calcFifth(derived.dodge || 0) + '</span>\
                            </div>\
                        </div>\
                        <div class="combat-stat-box">\
                            <div class="combat-stat-label">Movimento</div>\
                            <div class="combat-stat-value">' + (derived.move || 8) + '</div>\
                        </div>\
                        <div class="combat-stat-box">\
                            <div class="combat-stat-label">Armadura</div>\
                            <div class="combat-stat-value">\
                                <input type="number" class="form-input form-input-number combat-armor-input" \
                                    id="armor-value" value="' + (data.combat ? data.combat.armor : 0) + '" min="0">\
                            </div>\
                        </div>\
                    </div>\
                </div>\
            </div>\
            \
            <div class="card">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">🥊</span> Perícias de Combate</h3>\
                </div>\
                <div class="card-body">\
                    <div class="combat-skills-grid">\
                        ' + renderCombatSkills(data) + '\
                    </div>\
                </div>\
            </div>\
            \
            <div class="card">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">🗡️</span> Armas em Posse</h3>\
                </div>\
                <div class="card-body">\
                    ' + (weapons && weapons.length > 0 ? '\
                    <div class="weapons-grid">\
                        ' + renderWeaponCards(data) + '\
                    </div>' : '\
                    <div class="empty-state">\
                        <div class="empty-state-icon">🗡️</div>\
                        <h3 class="empty-state-title">Nenhuma arma equipada</h3>\
                        <p class="empty-state-text">Nenhuma arma disponível.</p>\
                    </div>') + '\
                </div>\
            </div>\
        </div>';
        
        setupCombateEvents(container, data);
    }
    
    function renderCombatSkills(data) {
        var combatSkills = Data.getCombatSkills();
        var attributes = data.attributes || {};
        
        var html = '';
        
        combatSkills.forEach(function(skill) {
            var base = Data.getSkillBase(skill.id, attributes);
            var current = (data.skills && data.skills[skill.id] !== undefined) ? data.skills[skill.id] : base;
            
            html += '\
            <div class="skill-item combat-skill">\
                <div class="skill-name"><span>' + skill.name + '</span></div>\
                <div class="skill-values">\
                    <span class="value-regular">' + current + '%</span>\
                    <span class="value-hard">' + Calculator.calcHalf(current) + '</span>\
                    <span class="value-extreme">' + Calculator.calcFifth(current) + '</span>\
                </div>\
            </div>';
        });
        
        return html;
    }
    
    function renderWeaponCards(data) {
        var weapons = data.inventory ? data.inventory.weapons : [];
        var attributes = data.attributes || {};
        
        var html = '';
        weapons.forEach(function(weapon, index) {
            var skillId = weapon.skill || 'fighting_brawl';
            var skillBase = Data.getSkillBase(skillId, attributes);
            var skillValue = (data.skills && data.skills[skillId] !== undefined) ? data.skills[skillId] : skillBase;
            
            var skill = Data.getSkillById(skillId);
            var skillName = skill ? skill.name : 'Briga';
            
            // Parse ammo max (pega primeiro número da string de munição)
            var ammoMax = 0;
            var hasAmmo = weapon.ammo && weapon.ammo !== '-' && weapon.ammo !== '—';
            if (hasAmmo) {
                var ammoMatch = String(weapon.ammo).match(/(\d+)/);
                ammoMax = ammoMatch ? parseInt(ammoMatch[1]) : 0;
            }
            var currentAmmo = weapon.currentAmmo !== undefined ? weapon.currentAmmo : ammoMax;
            
            // Verifica se arma tem dano por distância
            var hasRangeDamage = typeof Dice !== 'undefined' && Dice.hasRangeBasedDamage(weapon);
            var rangeDamage = hasRangeDamage ? Dice.parseRangeDamage(weapon.damage) : null;
            var rangeDistance = hasRangeDamage ? Dice.parseRangeDistance(weapon.range) : null;
            var selectedRange = weapon.selectedRange || 'short';
            
            html += '\
            <div class="weapon-card" data-weapon-index="' + index + '">\
                <div class="weapon-card__header">\
                    <div class="weapon-card__name">' + Utils.escapeHtml(weapon.name) + '</div>\
                    <div class="weapon-card__damage">💥 ' + weapon.damage + '</div>\
                </div>\
                <div class="weapon-card__skill">\
                    <span class="weapon-card__skill-label">' + skillName + '</span>\
                    <div class="weapon-card__skill-values">\
                        <span class="value-regular">' + skillValue + '%</span>\
                        <span class="value-hard">' + Calculator.calcHalf(skillValue) + '</span>\
                        <span class="value-extreme">' + Calculator.calcFifth(skillValue) + '</span>\
                    </div>\
                </div>\
                ' + (hasRangeDamage ? '\
                <div class="weapon-card__range">\
                    <span class="weapon-card__range-label">📏 Distância do Disparo</span>\
                    <div class="weapon-card__range-selector" data-weapon-index="' + index + '">\
                        <button class="btn btn-range' + (selectedRange === 'short' ? ' active' : '') + '" data-range="short" data-weapon-index="' + index + '">\
                            <span class="range-name">Curta</span>\
                            <span class="range-damage">' + (rangeDamage ? rangeDamage.short : '') + '</span>\
                            <span class="range-distance">' + (rangeDistance ? rangeDistance.short + 'm' : '') + '</span>\
                        </button>\
                        <button class="btn btn-range' + (selectedRange === 'medium' ? ' active' : '') + '" data-range="medium" data-weapon-index="' + index + '">\
                            <span class="range-name">Média</span>\
                            <span class="range-damage">' + (rangeDamage ? rangeDamage.medium : '') + '</span>\
                            <span class="range-distance">' + (rangeDistance ? rangeDistance.medium + 'm' : '') + '</span>\
                        </button>\
                        <button class="btn btn-range' + (selectedRange === 'long' ? ' active' : '') + '" data-range="long" data-weapon-index="' + index + '">\
                            <span class="range-name">Longa</span>\
                            <span class="range-damage">' + (rangeDamage ? rangeDamage.long : '') + '</span>\
                            <span class="range-distance">' + (rangeDistance ? rangeDistance.long + 'm' : '') + '</span>\
                        </button>\
                    </div>\
                </div>' : '') + '\
                <div class="weapon-card__actions">\
                    <button class="btn btn-roll-attack" data-weapon-index="' + index + '" data-skill-value="' + skillValue + '">\
                        🎲 Atacar\
                    </button>\
                    <div class="weapon-card__roll-result" id="roll-result-' + index + '"></div>\
                </div>\
                ' + (hasAmmo ? '\
                <div class="weapon-card__ammo">\
                    <span class="weapon-card__ammo-label">🔫 Munição</span>\
                    <div class="weapon-card__ammo-controls">\
                        <button class="btn btn-ammo btn-ammo-minus" data-weapon-index="' + index + '" data-ammo-max="' + ammoMax + '">-</button>\
                        <span class="weapon-card__ammo-value" id="ammo-value-' + index + '">' + currentAmmo + '</span>\
                        <span class="weapon-card__ammo-max">/ ' + ammoMax + '</span>\
                        <button class="btn btn-ammo btn-ammo-plus" data-weapon-index="' + index + '" data-ammo-max="' + ammoMax + '">+</button>\
                        <button class="btn btn-reload" data-weapon-index="' + index + '" data-ammo-max="' + ammoMax + '" title="Recarregar">R</button>\
                    </div>\
                </div>' : '') + '\
            </div>';
        });
        
        return html;
    }
    
    function setupCombateEvents(container, data) {
        var derived = data.derived || {};
        var damageBonus = derived.damageBonus || '0';
        
        // Armadura
        var armorInput = container.querySelector('#armor-value');
        if (armorInput) {
            armorInput.addEventListener('change', function() {
                if (!data.combat) data.combat = {};
                data.combat.armor = parseInt(armorInput.value) || 0;
            });
        }
        
        // ========================================
        // SELETORES DE DISTÂNCIA PARA ARMAS
        // ========================================
        
        var rangeButtons = container.querySelectorAll('.btn-range');
        rangeButtons.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                var weaponIndex = parseInt(btn.getAttribute('data-weapon-index'));
                var range = btn.getAttribute('data-range');
                
                // Atualiza a distância selecionada na arma
                if (data.inventory && data.inventory.weapons && data.inventory.weapons[weaponIndex]) {
                    data.inventory.weapons[weaponIndex].selectedRange = range;
                }
                
                // Atualiza a UI - remove active de todos os botões do mesmo seletor
                var selector = btn.parentElement;
                var buttons = selector.querySelectorAll('.btn-range');
                buttons.forEach(function(b) { b.classList.remove('active'); });
                btn.classList.add('active');
            });
        });
        
        // ========================================
        // CLICK-TO-ROLL: PERÍCIAS DE COMBATE
        // ========================================
        
        var combatSkills = container.querySelectorAll('.combat-skill');
        combatSkills.forEach(function(skillEl) {
            var nameEl = skillEl.querySelector('.skill-name span');
            if (nameEl) {
                nameEl.classList.add('rollable-skill');
                nameEl.title = 'Clique para rolar';
                nameEl.style.cursor = 'pointer';
                
                nameEl.addEventListener('click', function(e) {
                    e.stopPropagation();
                    
                    var skillName = nameEl.textContent;
                    var valueEl = skillEl.querySelector('.value-regular');
                    var skillValue = parseInt(valueEl.textContent) || 0;
                    
                    // Rola o teste usando o sistema Dice
                    if (typeof Dice !== 'undefined') {
                        var result = Dice.rollTest({
                            name: skillName,
                            target: skillValue,
                            bonusDice: Dice.getBonusDice(),
                            type: 'skill'
                        });
                        
                        // Exibe o resultado
                        Dice.showResultBox(result);
                        
                        // Efeito visual
                        nameEl.classList.add('rolling');
                        setTimeout(function() { nameEl.classList.remove('rolling'); }, 300);
                    }
                });
            }
        });
        
        // ========================================
        // ROLAGEM DE ATAQUE COM ARMAS
        // ========================================
        
        var rollButtons = container.querySelectorAll('.btn-roll-attack');
        rollButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var weaponIndex = parseInt(btn.getAttribute('data-weapon-index'));
                var skillValue = parseInt(btn.getAttribute('data-skill-value'));
                var resultDiv = container.querySelector('#roll-result-' + weaponIndex);
                
                // Obtém dados da arma
                var weapon = (data.inventory && data.inventory.weapons) ? data.inventory.weapons[weaponIndex] : null;
                if (!weapon) return;
                
                // Usa o sistema Dice para rolar ataque completo
                if (typeof Dice !== 'undefined') {
                    var skillId = weapon.skill || 'fighting_brawl';
                    var skill = Data.getSkillById(skillId);
                    var skillName = skill ? skill.name : 'Ataque';
                    
                    // Obtém a distância selecionada (padrão: curta)
                    var selectedRange = weapon.selectedRange || 'short';
                    
                    var attackResult = Dice.rollAttack({
                        weapon: weapon,
                        skillValue: skillValue,
                        skillName: skillName,
                        bonusDice: Dice.getBonusDice(),
                        damageBonus: damageBonus,
                        selectedRange: selectedRange
                    });
                    
                    // Exibe na caixa flutuante
                    Dice.showResultBox(attackResult);
                    
                    // Também exibe resultado resumido no card
                    var resultText = '';
                    var resultClass = attackResult.resultLabel.class;
                    
                    resultText = attackResult.resultLabel.icon + ' ' + attackResult.roll.finalRoll + ' - ' + attackResult.resultLabel.text;
                    
                    // Se acertou, mostra dano
                    if (attackResult.isSuccess && attackResult.damage) {
                        resultText += ' | Dano: ' + attackResult.damage.total;
                        if (attackResult.isExtreme) {
                            resultText += ' (x2!)';
                        }
                    }
                    
                    // Se teve defeito
                    if (attackResult.hasMalfunction) {
                        resultText += ' ⚠️ DEFEITO!';
                    }
                    
                    resultDiv.textContent = resultText;
                    resultDiv.className = 'weapon-card__roll-result ' + resultClass;
                    
                    // Animação de fade-in
                    resultDiv.style.opacity = '0';
                    setTimeout(function() {
                        resultDiv.style.opacity = '1';
                    }, 10);
                } else {
                    // Fallback para sistema antigo se Dice não estiver disponível
                    var roll = Math.floor(Math.random() * 100) + 1;
                    var halfValue = Calculator.calcHalf(skillValue);
                    var fifthValue = Calculator.calcFifth(skillValue);
                    
                    var resultText = '';
                    var resultClass = '';
                    
                    if (roll === 1) {
                        resultText = '🌟 ' + roll + ' - Crítico!';
                        resultClass = 'roll-critical';
                    } else if (roll <= fifthValue) {
                        resultText = '✨ ' + roll + ' - Extremo!';
                        resultClass = 'roll-extreme';
                    } else if (roll <= halfValue) {
                        resultText = '✅ ' + roll + ' - Difícil';
                        resultClass = 'roll-hard';
                    } else if (roll <= skillValue) {
                        resultText = '✅ ' + roll + ' - Sucesso';
                        resultClass = 'roll-success';
                    } else if (roll >= 96) {
                        resultText = '💥 ' + roll + ' - Desastre!';
                        resultClass = 'roll-fumble';
                    } else {
                        resultText = '❌ ' + roll + ' - Falha';
                        resultClass = 'roll-fail';
                    }
                    
                    resultDiv.textContent = resultText;
                    resultDiv.className = 'weapon-card__roll-result ' + resultClass;
                    
                    resultDiv.style.opacity = '0';
                    setTimeout(function() {
                        resultDiv.style.opacity = '1';
                    }, 10);
                }
            });
        });
        
        // ========================================
        // CLICK-TO-ROLL: ESQUIVA
        // ========================================
        
        var dodgeBox = container.querySelector('.combat-stat-box:nth-child(4)');
        if (dodgeBox) {
            var dodgeLabel = dodgeBox.querySelector('.combat-stat-label');
            if (dodgeLabel) {
                dodgeLabel.classList.add('rollable-skill');
                dodgeLabel.title = 'Clique para rolar Esquiva';
                dodgeLabel.style.cursor = 'pointer';
                
                dodgeLabel.addEventListener('click', function(e) {
                    e.stopPropagation();
                    
                    var dodgeValue = derived.dodge || 0;
                    
                    if (typeof Dice !== 'undefined') {
                        var result = Dice.rollTest({
                            name: 'Esquiva',
                            target: dodgeValue,
                            bonusDice: Dice.getBonusDice(),
                            type: 'skill'
                        });
                        
                        Dice.showResultBox(result);
                        
                        dodgeLabel.classList.add('rolling');
                        setTimeout(function() { dodgeLabel.classList.remove('rolling'); }, 300);
                    }
                });
            }
        }
        
        // Botões de munição (-)
        var minusButtons = container.querySelectorAll('.btn-ammo-minus');
        minusButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var weaponIndex = parseInt(btn.getAttribute('data-weapon-index'));
                var ammoSpan = container.querySelector('#ammo-value-' + weaponIndex);
                var currentAmmo = parseInt(ammoSpan.textContent) || 0;
                
                if (currentAmmo > 0) {
                    currentAmmo--;
                    ammoSpan.textContent = currentAmmo;
                    
                    // Salvar no data
                    if (data.inventory && data.inventory.weapons && data.inventory.weapons[weaponIndex]) {
                        data.inventory.weapons[weaponIndex].currentAmmo = currentAmmo;
                    }
                }
            });
        });
        
        // Botões de munição (+)
        var plusButtons = container.querySelectorAll('.btn-ammo-plus');
        plusButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var weaponIndex = parseInt(btn.getAttribute('data-weapon-index'));
                var ammoMax = parseInt(btn.getAttribute('data-ammo-max')) || 0;
                var ammoSpan = container.querySelector('#ammo-value-' + weaponIndex);
                var currentAmmo = parseInt(ammoSpan.textContent) || 0;
                
                if (currentAmmo < ammoMax) {
                    currentAmmo++;
                    ammoSpan.textContent = currentAmmo;
                    
                    // Salvar no data
                    if (data.inventory && data.inventory.weapons && data.inventory.weapons[weaponIndex]) {
                        data.inventory.weapons[weaponIndex].currentAmmo = currentAmmo;
                    }
                }
            });
        });
        
        // Botões de recarga (R)
        var reloadButtons = container.querySelectorAll('.btn-reload');
        reloadButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var weaponIndex = parseInt(btn.getAttribute('data-weapon-index'));
                var ammoMax = parseInt(btn.getAttribute('data-ammo-max')) || 0;
                var ammoSpan = container.querySelector('#ammo-value-' + weaponIndex);
                
                ammoSpan.textContent = ammoMax;
                
                // Salvar no data
                if (data.inventory && data.inventory.weapons && data.inventory.weapons[weaponIndex]) {
                    data.inventory.weapons[weaponIndex].currentAmmo = ammoMax;
                }
                
                // Feedback visual
                ammoSpan.style.color = 'var(--color-success)';
                setTimeout(function() {
                    ammoSpan.style.color = '';
                }, 300);
            });
        });
    }
    
    // ========================================
    // PÁGINA CRIAÇÃO DE PERSONAGEM
    // ========================================
    
    function renderCriacao(container, data, onComplete) {
        container.innerHTML = '\
        <div class="page-criacao fade-in">\
            <div class="section-title">\
                <span class="icon">🎲</span>\
                <h2>Criação de Personagem</h2>\
            </div>\
            \
            <div class="card card-cosmic">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">📜</span> Rolagem de Características</h3>\
                </div>\
                <div class="card-body">\
                    <div id="character-creation-container"></div>\
                </div>\
            </div>\
            \
            <div class="card">\
                <div class="card-header">\
                    <h3 class="card-title"><span class="icon">📖</span> Regras de Criação</h3>\
                </div>\
                <div class="card-body">\
                    <div class="creation-rules">\
                        <div class="creation-rule">\
                            <h4><span class="icon">🎯</span> Grupo A — 3D6 × 5</h4>\
                            <p>FOR, CON, DES, APA, POD — Os valores podem ser trocados livremente <strong>apenas entre características deste grupo</strong>.</p>\
                        </div>\
                        <div class="creation-rule">\
                            <h4><span class="icon">📐</span> Grupo B — (2D6+6) × 5</h4>\
                            <p>TAM, INT, EDU — Os valores podem ser trocados livremente <strong>apenas entre características deste grupo</strong>.</p>\
                        </div>\
                        <div class="creation-rule">\
                            <h4><span class="icon">🍀</span> Sorte — 3D6 × 5</h4>\
                            <p>A Sorte é rolada separadamente e <strong>não pode ser trocada</strong> com nenhuma outra característica.</p>\
                        </div>\
                    </div>\
                </div>\
            </div>\
        </div>';
        
        // Inicializa o sistema de criação
        var creationContainer = container.querySelector('#character-creation-container');
        if (typeof Dice !== 'undefined') {
            Dice.showCharacterCreation(creationContainer, onComplete);
        } else {
            creationContainer.innerHTML = '<p class="text-error">Sistema de dados não disponível.</p>';
        }
    }
    
    // ========================================
    // API PÚBLICA
    // ========================================
    
    return {
        renderPersonagem: renderPersonagem,
        renderPericias: renderPericias,
        renderInventario: renderInventario,
        renderCombate: renderCombate,
        renderCriacao: renderCriacao
    };
})();
