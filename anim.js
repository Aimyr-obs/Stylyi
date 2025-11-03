//настройки
let options = {
    root: null,
    rootMargin: "5px",
    threshold: 0.6
}
//Функция обратного вызова
let callback = function(entries, observer, observe) {
        entries.forEach(entry => {
            //если элемент является наблюдаемым
            if (entry.isIntersecting) {
                console.log('find', entry);
                //добавляем класс active
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
}
//наблюдатель
let observer = new IntersectionObserver(callback, options);


//определение объекта за которым наблюдем
let targets = document.querySelectorAll('.anim:not(.secret)')
targets.forEach(target => {
    observer.observe(target);
});

function animText(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.visibility = 'visible';
        setTimeout(() => {
            element.classList.add('active');
        }, 40);
    }
}

document.getElementById('vis1').addEventListener('click', function() {
        animText('hidden1');
        this.removeEventListener('click', arguments.callee);
    })
document.getElementById('vis2').addEventListener('click', function() {
        animText('hidden2');
        this.removeEventListener('click', arguments.callee);
    })
document.getElementById('vis3').addEventListener('click', function() {
        animText('hidden3');
        this.removeEventListener('click', arguments.callee);
    })
