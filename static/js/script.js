/**
 * Function to loop through the banner elements and handle the active class
 * param {list} bannerElements
 * param {string} direction
 * return void
 */
function loopBannerElements(bannerList, direction) {
    // Loop through the banner elements
    for (let index = 0; index < bannerList.length; index++) {
        // Get the banner element
        let banner = bannerList[index];
        // Check which banner is active and toggle the active class to the next banner
        if (banner.classList.contains('active')) {
            banner.classList.remove('active');
            banner.classList.add('out');
            // Get the next index according to the direction
            let nextIndex = direction === 'right' ? index + 1 : index - 1;
            // Check if the next index is greater than the banner list length and reset the index to 0
            if (direction === 'right' && nextIndex >= bannerList.length) {
                nextIndex = 0;
            }
            // Check if the next index is less than 0 and reset the index to the last index
            if (direction === 'left' && nextIndex < 0) {
                nextIndex = bannerList.length - 1;
            }
            bannerList[nextIndex].classList.add('active');
            return; // Break the loop
        }
    };
}


/**
 * Function to animate the banner
 * return void
 */
function animateBanner() {
    // Get the banner elements list
    const bannerList = document.querySelectorAll('.banner li');
    // Get the right arrow element
    const rightArrow = document.querySelector('.banner__right-arrow');
    // Get the left arrow element
    const leftArrow = document.querySelector('.banner__left-arrow');
    
    // Add click event listener to the right arrow and call the loopBannerElements function
    rightArrow.addEventListener('click', () => {
        // Change animation direction
        bannerList.forEach(banner => {
            banner.classList.remove('reverse');
            banner.classList.remove('out');
        });
        loopBannerElements(bannerList, 'right');
    });
    // Add click event listener to the left arrow and call the loopBannerElements function
    leftArrow.addEventListener('click', () => {
        // Change animation direction
        bannerList.forEach(banner => {
            banner.classList.add('reverse');
            banner.classList.remove('out');
        });
        loopBannerElements(bannerList, 'left');
    });
}
// Call the function
animateBanner();