(function() {
      (function() {
          // Menu.
const mobileMenu1 = document.getElementById("menu-1-mobile");
if (mobileMenu1) {
  const openBtn = document.getElementById("menu-1-mobile-button");
  const closeBtn = document.getElementById("menu-1-mobile-close-button");

  if (typeof window.disableBodyScroll !== "function") {
    function disableBodyScroll() {
      document.body.style.overflowX = "hidden";
    }
  }
  if (typeof window.enableBodyScroll !== "function") {
    function enableBodyScroll() {
      document.body.style.overflowX = "";
    }
  }

  // Initially hide mobile menu
  gsap.set(mobileMenu1, { y: "-100%", autoAlpha: 0 });

  openBtn.addEventListener("click", () => {
    gsap.to(mobileMenu1, {
      y: "0%",
      autoAlpha: 1,
      duration: 0.5,
      ease: "power2.out",
    });
    disableBodyScroll();
  });

  closeBtn.addEventListener("click", () => {
    gsap.to(mobileMenu1, {
      y: "-100%",
      autoAlpha: 0,
      duration: 0.5,
      ease: "power2.in",
      onComplete: enableBodyScroll,
    });
  });
}

let wrapRect = document.querySelector('.infinite-logos-scroll-wrap').getBoundingClientRect();
const scrollWrap = document.querySelector('.infinite-logos-scroll-wrap');
let scrollContents = scrollWrap.querySelectorAll('.infinite-logos-scroll');
let images = scrollWrap.querySelectorAll('img');
scrollWrap.appendChild(scrollContents[0].cloneNode(true));
// Check space between images.
function getImageSpace() {
    let space = 40;
    const rect1 = images[0].getBoundingClientRect();
    const rect2 = images[1].getBoundingClientRect();
    space = rect2.left - (rect1.left + rect1.width);
    return space;
}
// Refresh the scroll contents.
scrollContents = scrollWrap.querySelectorAll('.infinite-logos-scroll');
images = scrollWrap.querySelectorAll('img');
// Position the scroll contents.
scrollContents?.forEach(scrollContent => {
    scrollContent.style.position = "relative";
    scrollContent.style.left = images[0].width + getImageSpace() + 'px';
});
scrollWrap.style.columnGap = getImageSpace() + 'px';
// Update the opacity of the images based on their position.
function updateOpacity() {
    wrapRect = scrollWrap.getBoundingClientRect();
    const wrapLeft = wrapRect.left;
    const wrapRight = wrapRect.right;
    const wrapWidth = wrapRect.width;
    const leftThreshold = wrapLeft + wrapWidth * 0.25;
    const rightThreshold = wrapRight - wrapWidth * 0.25;

    images.forEach(img => {
        const imgRect = img.getBoundingClientRect();
        const imgCenter = imgRect.left + imgRect.width / 2;

        let opacity = 1;
        if (imgCenter < leftThreshold) {
            // Fade out as it approaches left 25%
            opacity = Math.max(0.2, (imgCenter - wrapLeft) / (wrapWidth * 0.25));
        } else if (imgCenter > rightThreshold) {
            // Fade out as it approaches right 25%
            opacity = Math.max(0.2, (wrapRight - imgCenter) / (wrapWidth * 0.25));
        }
        img.style.opacity = opacity;
    });
}
// Infinite scroll, only work when there are multiple scroll contents and images are even.
if (scrollContents.length > 0 && images.length % 2 === 0) {
    gsap.to(scrollContents, {
        xPercent: -((images.length - 1) * 10),
        repeat: -1,
        ease: "none",
        duration: images.length * 2,
        onUpdate: updateOpacity
    });
}

        })();

    })();