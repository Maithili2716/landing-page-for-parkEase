// --- ParkEase Operational Sequence (Marketing/Gamified Workflow) ---

document.addEventListener('DOMContentLoaded', () => {
     const searchForm = document.querySelector('.search-form');
     const stepContainers = document.querySelectorAll('.step-container');
     const stepTitles = document.querySelectorAll('.step-title');
     const inputField = document.querySelector('.cyber-input');
 
     // Simulate user search input (The trigger for the gamified sequence)
     searchForm.addEventListener('submit', (e) => {
         e.preventDefault();
         
         // Disable search to prevent re-triggering during animation
         const searchButton = searchForm.querySelector('.cyber-button');
         searchButton.disabled = true;
         searchButton.textContent = 'SCANNING...';
 
         // Reset all steps to initial (off) state
         stepContainers.forEach(container => container.classList.remove('step-active'));
         
         // Initiate the gamified workflow sequence
         initiateWorkflowSequence(searchButton);
     });
 
     /**
      * Simulates the 3-Step App Workflow: Locate -> Book -> Host.
      */
     const initiateWorkflowSequence = (button) => {
         let stepIndex = 0;
         const totalSteps = stepContainers.length;
 
         const sequenceInterval = setInterval(() => {
             if (stepIndex < totalSteps) {
                 // 1. Activate the current step
                 stepContainers[stepIndex].classList.add('step-active');
                 
                 // 2. Add an engaging message to the input field
                 if (stepIndex === 0) {
                     inputField.value = `[LOCATING] ${inputField.value}... 80% Match.`;
                 } else if (stepIndex === 1) {
                     inputField.value = `[SECURED] Booking Token Generated. ETA 3min.`;
                 } else if (stepIndex === 2) {
                     inputField.value = `[CREDITS] Host Feature Activated. Start Earning!`;
                 }
                 
                 stepIndex++;
             } else {
                 // Sequence is complete
                 clearInterval(sequenceInterval);
                 
                 // Reset button and prompt for download
                 setTimeout(() => {
                     button.disabled = false;
                     button.textContent = 'DOWNLOAD_APP >';
                     button.classList.add('cta-pulse');
                     inputField.value = 'Simulate Complete. Download the App to Deploy.';
                 }, 1000);
             }
         }, 1500); // Advance to the next step every 1.5 seconds
     };
 
     // Initial log-like animation on page load (A small touch for the aesthetic)
     inputField.value = 'SYSTEM_INIT: Waiting for deployment coordinates...';
     setTimeout(() => {
         inputField.value = 'ENTER TARGET DESTINATION...';
     }, 2500);
 });