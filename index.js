gsap.registerPlugin(SplitText,GSDevTools)

const squares = document.querySelectorAll('#squares rect')
const redShapes = document.querySelectorAll('.red')
const burgerLayers = document.querySelectorAll('.burger')
const replayBTN = document.querySelector('.replay-btn')

let splitTitleTop = SplitText.create(".title-top", {type: "chars"})
let splitTitleBottom = SplitText.create(".title-bottom", {type: "chars"})
let splitTitleTopLight = SplitText.create(".title-top-light", {type: "chars"})
let splitTitleBottomLight = SplitText.create(".title-bottom-light", {type: "chars"})
let splitTextBody = SplitText.create(".text-body", {type: "lines"})

replayBTN.addEventListener('click', () => {
    console.log("clicked")
    tl.restart()
})


const tl = gsap.timeline()

tl.from(squares, {scale: 0, transformOrigin: "center center", stagger: {each: 0.01, from: "random", ease: "power2.out"}})
    .from(redShapes, {x: -1000, stagger: 0.1, ease: "power2.out"}, "-=70%")
    .from(".bottom-bun", {x: -800, scale: 1.5,duration: 1, ease: "power2.out"}, "-=10%")
    .from(".sauce", {y: -800, duration: 0.7, ease: "power2.out"}, "-=50%")
    .from(".salad", {y: -800, duration: 0.7, ease: "power2.out"}, "-=70%")
    .from(".fish", {y: -800, duration: 0.7, ease: "power2.out"}, "-=70%")
    .from(".cheese", {y: -800, duration: 0.7, ease: "power2.out"}, "-=70%")
    .from(".top-bun", {y: -800,duration: 0.5, ease: "back.out(0.5)"}, "-=70%")
    .from(splitTitleTop.chars, {y: -200, opacity: 0, stagger: 0.03, ease: "power2.out"}, "-=50%")
    .from(splitTitleBottom.chars, {y: 200, opacity: 0, stagger: 0.03, ease: "power2.out"}, "<")
    .from(splitTextBody.lines, {x: -100, opacity: 0, stagger: 0.08, ease: "power2.out"}, "-=70%")
    .from(".title-bottom-light", {y: -200, opacity: 0, stagger: 0.03, ease: "power2.out"}, "-=50%")
    .from(".title-top-light", {y: 200, opacity: 0, stagger: 0.1, ease: "power2.out"}, "<")
    

//GSDevTools.create({animation: tl});