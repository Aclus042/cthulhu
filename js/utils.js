/**
 * Call of Cthulhu - Utility Functions
 * Funções auxiliares globais
 */

var Utils = (function() {
    
    function escapeHtml(text) {
        if (!text) return '';
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    function showToast(message, type) {
        type = type || 'success';
        
        var container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        
        var toast = document.createElement('div');
        toast.className = 'toast toast-' + type;
        
        var icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️'
        };
        
        toast.innerHTML = '<span class="toast-icon">' + (icons[type] || '📢') + '</span>' +
                          '<span class="toast-message">' + message + '</span>';
        
        container.appendChild(toast);
        
        setTimeout(function() {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(function() { toast.remove(); }, 300);
        }, 3000);
    }
    
    function debounce(func, wait) {
        var timeout;
        return function() {
            var context = this;
            var args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }
    
    return {
        escapeHtml: escapeHtml,
        showToast: showToast,
        debounce: debounce
    };
})();
