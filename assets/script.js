
document.addEventListener('DOMContentLoaded', () => {
    const wadahSlide = document.querySelector('.slide');
    const btnKiri = document.getElementById('btnKiri'); // Sesuaikan jika ID tombol Anda masih btnAtas
    const btnKanan = document.getElementById('btnKanan'); // Sesuaikan jika ID tombol Anda masih btnBawah

    if (wadahSlide && btnKiri && btnKanan) {
        btnKanan.addEventListener('click', () => {
            const kartu = wadahSlide.querySelector('.kartu-guru');
            if (kartu) {
                wadahSlide.scrollBy({ left: kartu.offsetWidth + 20, behavior: 'smooth' });
            }
        });

        btnKiri.addEventListener('click', () => {
            const kartu = wadahSlide.querySelector('.kartu-guru');
            if (kartu) {
                wadahSlide.scrollBy({ left: -(kartu.offsetWidth + 20), behavior: 'smooth' });
            }
        });
    }
});

