let feedbackTrack = document.querySelector(".track");
let feedbackPosition = 0;
let feedbackSpeed = 0.5;

function infiniteAnimation(){
    feedbackPosition-= feedbackSpeed;
    feedbackTrack.style.transform = `translateX(${feedbackPosition}px)`;
    let firstItem = feedbackTrack.firstElementChild;
    const itemPosition = firstItem.getBoundingClientRect();
    if(itemPosition.right <= 0 ){
        let itemWidth = firstItem.offsetWidth;
        let gap = 30;
        feedbackTrack.appendChild(firstItem);
        feedbackPosition+= gap + itemWidth;
        feedbackTrack.style.transform = `translateX(${feedbackPosition}px)`;
    }
    requestAnimationFrame(infiniteAnimation);
}

infiniteAnimation();