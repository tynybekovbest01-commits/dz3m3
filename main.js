const kvadrat = document.getElementById('square');
let pozitsiyaX = 0;
let pozitsiyaY = 0;
document.addEventListener('keydown', function (event) {
     if (event.key === 'r' || event.key === 'R' || event.key === 'к' || event.key === 'К') {
          location.href = 'scare.html';
          return;
     }
     if (event.key === 'ArrowUp') pozitsiyaY = pozitsiyaY - 20;
     if (event.key === 'ArrowDown') pozitsiyaY = pozitsiyaY + 20;
     if (event.key === 'ArrowLeft') pozitsiyaX = pozitsiyaX - 20;
     if (event.key === 'ArrowRight') pozitsiyaX = pozitsiyaX + 20;
     if (pozitsiyaX < 0) pozitsiyaX = 0;
     if (pozitsiyaY < 0) pozitsiyaY = 0;
     if (pozitsiyaX > innerWidth - 200) pozitsiyaX = innerWidth - 200;
     if (pozitsiyaY > innerHeight - 200) pozitsiyaY = innerHeight - 200;
     kvadrat.style.left = pozitsiyaX + 'px';
     kvadrat.style.top = pozitsiyaY + 'px';
});