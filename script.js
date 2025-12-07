function animation1() {
    let tl = gsap.timeline();

    tl.from("nav h1, a, nav button", {
        y: -40,
        opacity: 0,
        duration: 0.3,
        delay: 0.2,
        stagger: 0.2
    })

    tl.from(".first_part h1", {
        x: -50,
        opacity: 0,
        duration: 0.3,
    })
    tl.from(".first_part p", {
        x: -50,
        opacity: 0,
        duration: 0.3,
    })
    tl.from(".first_part button", {
        opacity: 0,
        duration: 0.3,
    })

    tl.from(".second_part img", {
        opacity: 0,
        duration: 0.3,
    }, "-=1")

    tl.from(".brand-img img", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2
    })
}

animation1();

function animation2() {
    let tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".sec_2",
            scroller: "body",
            // markers: true,
            start: "top 50%",
            end: "top 0%",
            scrub: 3
        }
    })

    tl2.from(".service", {
        y: 100,
        opacity: 0,
        duration: 0.7
    })

    tl2.from(".element.box_bg1.line1.left", {
        x: -300,
        opacity: 0,
        duration: 0.7

    }, "anim")
    tl2.from(".element.box_bg2.line1.right", {
        x: 300,
        opacity: 0,
        duration: 0.7

    }, "anim")

    tl2.from(".element.box_bg2.line2.left", {
        x: -300,
        opacity: 0,
        duration: 0.7

    }, "anim1")
    tl2.from(".element.box_bg1.line2.right", {
        x: 300,
        opacity: 0,
        duration: 0.7

    }, "anim1")
}

animation2();