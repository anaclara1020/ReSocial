document.addEventListener('DOMContentLoaded', function() {
    
    
    const socialIcons = document.querySelectorAll('.social-icon');
    
    let selectedNetworks = [];
    
    
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            
            const network = this.getAttribute('data-network');
            
            
            this.classList.toggle('selected');
            
            
            if (this.classList.contains('selected')) {
              
                if (!selectedNetworks.includes(network)) {
                    selectedNetworks.push(network);
                }
                console.log(`${network} selecionado`);
            } else {

                selectedNetworks = selectedNetworks.filter(n => n !== network);
                console.log(`${network} desselecionado`);
            }
            
            console.log('Redes selecionadas:', selectedNetworks);
        });
    });
    
    window.getSelectedNetworks = function() {
        return selectedNetworks;
    };
    
    socialIcons.forEach(icon => {
        icon.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        icon.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
    });
});
