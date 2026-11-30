let track = document.querySelector(".trusted-track");

let position = 0;
let speed = 0.5;

function infinitiAnimation(){
    position-= speed;
    track.style.transform = `translateX(${position}px)`;
    let firstItem = track.firstElementChild;
    const itemPosition = firstItem.getBoundingClientRect();
    if(itemPosition.right <= 0 ){
        let itemWidth = firstItem.offsetWidth;
        // let gap = parseFloat(
        //     getComputedStyle(track).gap
        // );
        let gap = 80
        track.appendChild(firstItem);
        position+=gap+itemWidth;
        track.style.transform = `translateX(${position}px)`;
    }
    requestAnimationFrame(infinitiAnimation);
}
infinitiAnimation();