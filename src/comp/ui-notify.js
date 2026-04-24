(function () {
    function ensureContainer() {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.style.position = 'fixed';
            container.style.top = '20px';
            container.style.right = '20px';
            container.style.zIndex = '9999';
            container.style.display = 'flex';
            container.style.flexDirection = 'column';
            container.style.gap = '10px';
            container.style.maxWidth = '360px';
            document.body.appendChild(container);
        }
        return container;
    }

    function getToastColors(type) {
        if (type === 'success') {
            return {
                border: '#1f8f50',
                bg: '#eaf8f0',
                text: '#0e4d2d'
            };
        }

        return {
            border: '#c0392b',
            bg: '#fdecea',
            text: '#7a1f17'
        };
    }

    window.notify = function notify(options) {
        const container = ensureContainer();
        const type = options && options.type ? options.type : 'error';
        const message = options && options.message ? options.message : 'Ocurrio un error';
        const duration = options && options.duration ? options.duration : 3500;
        const colors = getToastColors(type);

        const toast = document.createElement('div');
        toast.style.background = colors.bg;
        toast.style.border = '1px solid ' + colors.border;
        toast.style.borderLeft = '6px solid ' + colors.border;
        toast.style.borderRadius = '10px';
        toast.style.padding = '12px 14px';
        toast.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)';
        toast.style.color = colors.text;
        toast.style.fontSize = '14px';
        toast.style.lineHeight = '1.35';
        toast.style.fontWeight = '600';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        toast.style.transition = 'all 180ms ease';
        toast.textContent = message;

        container.appendChild(toast);
        requestAnimationFrame(function () {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });

        setTimeout(function () {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-8px)';
            setTimeout(function () {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 180);
        }, duration);
    };
})();
