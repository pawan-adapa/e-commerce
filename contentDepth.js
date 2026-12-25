$(document).ready(function () {

    const milestones = [25, 50, 75, 100];

    const trackedMilestones = new Set();

    function trackContentDepth(depth) {

        console.log("Content Depth:", depth + "%");

        if (window.s) {

            s.linkTrackVars = "events,eVar10";
            s.linkTrackEvents = "event10";

            s.events = "event10";
            s.eVar10 = depth + "%";

            s.tl(
                true,
                "o",
                "Content Depth - " + depth + "%"
            );

            s.events = "";
            s.eVar10 = "";
        }
    }

    function updateScrollDepth() {

        const scrollTop = $(window).scrollTop();

        const scrollableHeight =
            $(document).height() - $(window).height();

        const percentage = scrollableHeight > 0
            ? Math.min(
                100,
                Math.max(
                    0,
                    (scrollTop / scrollableHeight) * 100
                )
            )
            : 100;

        $("#progressBar").css(
            "width",
            percentage + "%"
        );

        milestones.forEach(function (milestone) {

            if (
                percentage >= milestone &&
                !trackedMilestones.has(milestone)
            ) {

                trackedMilestones.add(milestone);

                trackContentDepth(milestone);
            }

        });
    }

    $(window).on(
        "scroll resize",
        updateScrollDepth
    );

    updateScrollDepth();

});
