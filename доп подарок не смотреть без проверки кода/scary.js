
        function goBack() {
            if(document.exitFullscreen) {
                document.exitFullscreen();
            }
            window.history.back();
        }
        setTimeout(() => {
            if(confirm("Обосрались?")) {
                goBack();
            }
        }, 15000);
        document.addEventListener('keydown', function(e) {
            if(e.key === 'Escape') {
                goBack();
            }
        });