// Usado para indicar em qual menu você está

(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.menu a');
  links.forEach(a => {
    const href = a.getAttribute('href');
    if(href === path){
      a.classList.add('active');
    }
  });
})();