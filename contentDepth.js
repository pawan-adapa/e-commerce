let depth25 = false;
let depth50 = false;
let depth75 = false;
let depth100 = false;

$(window).on("scroll", function () {

    let scrollTop = $(window).scrollTop();

    let documentHeight =
        $(document).height() - $(window).height();

    let percentage =
      Math.round((scrollTop / documentHeight) * 100);

    if (percentage >= 25 && !depth25) {

        depth25 = true;

        sendContentDepth(25);
    }

    if (percentage >= 50 && !depth50) {

        depth50 = true;

        sendContentDepth(50);
    }

    if (percentage >= 75 && !depth75) {

        depth75 = true;

        sendContentDepth(75);
    }

    if (percentage >= 100 && !depth100) {

        depth100 = true;

        sendContentDepth(100);
    }

});


function sendContentDepth(depth){

    console.log("Content Depth:", depth + "%");

    if(window.s){

        s.linkTrackVars =
            "events,eVar10";

        s.linkTrackEvents =
            "event10";

        s.events = "event10";

        s.eVar10 =
            depth + "%";

        s.tl(
            true,
            "o",
            "Content Depth - " + depth + "%"
        );
    }
}