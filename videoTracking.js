const video = document.getElementById('demoVideo');

let started = false;
let viewed25 = false;
let viewed50 = false;
let viewed75 = false;
let viewed100 = false;

video.addEventListener('play', function () {

    if (!started) {

        started = true;

        sendVideoEvent(
            "event20",
            "Video Start"
        );
    }
});

video.addEventListener('pause', function () {

    if(video.currentTime !== video.duration){

        sendVideoEvent(
            "event25",
            "Video Pause"
        );
    }
});

video.addEventListener('timeupdate', function () {

    let percent =
        Math.floor(
            (video.currentTime / video.duration) * 100
        );

    if(percent >= 25 && !viewed25){

        viewed25 = true;

        sendVideoDepth(
            "event21",
            "25%"
        );
    }

    if(percent >= 50 && !viewed50){

        viewed50 = true;

        sendVideoDepth(
            "event22",
            "50%"
        );
    }

    if(percent >= 75 && !viewed75){

        viewed75 = true;

        sendVideoDepth(
            "event23",
            "75%"
        );
    }

});

video.addEventListener('ended', function(){

    viewed100 = true;

    sendVideoDepth(
        "event24",
        "100%"
    );

});