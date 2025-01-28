/**
 * Function to animate the banner
 * return void
 */
function animateBanner() {
    // Get the banner elements list
    const bannerList = document.querySelectorAll('.banner li');
    
    // loop through the banner elements
    bannerList.forEach((banner, index) => {
        // Check which banner is active and toggle the active class to the next banner
        if (banner.classList.contains('active')) {
            banner.classList.toggle('active');
            let nextIndex = index + 1;
            // Check if the next index is greater than the banner list length and reset the index to 0
            if (nextIndex >= bannerList.length) {
                nextIndex = 0;
            }
            bannerList[nextIndex].classList.toggle('active');
            return; // Break the loop
        }
    });
}
// Call the function
animateBanner();