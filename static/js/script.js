/**
 * Function to loop through the banner elements and handle the active class
 * param {list} bannerElements
 * return void
 */
function loopBannerElements(bannerList) {
    // Loop through the banner elements
    for (let index = 0; index < bannerList.length; index++) {
        // Get the banner element
        let banner = bannerList[index];
        // Check which banner is active and toggle the active class to the next banner
        if (banner.classList.contains('active')) {
            banner.classList.remove('active');
            let nextIndex = index + 1;
            // Check if the next index is greater than the banner list length and reset the index to 0
            if (nextIndex >= bannerList.length) {
                nextIndex = 0;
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
    
    // Add click event listener to the right arrow and call the loopBannerElements function
    rightArrow.addEventListener('click', () => {
        loopBannerElements(bannerList);
    });
    
}
// Call the function
animateBanner();