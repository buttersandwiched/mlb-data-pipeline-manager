document.addEventListener("DOMContentLoaded", function () {
  /**
   * Helper function to handle form submission and API call.
   * @param {string} formId The ID of the form element.
   * @param {string} apiEndpoint The backend route to call.
   * @param {string} statusDivId The ID of the div for status messages.
   */
  async function setupPipelineExecutor(formId, apiEndpoint, statusDivId, logButtonId) {
    const form = document.getElementById(formId);
    const statusDiv = document.getElementById(statusDivId);
    const logButton = document.getElementById(logButtonId)

    if (!form || !statusDiv) {
      console.error(`Could not find form with ID: ${formId} or status div with ID: ${statusDivId}`);
      return;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault(); // Stop the default form submission
      statusDiv.classList.remove('hidden', 'completed', 'error'); // Clear previous states
      statusDiv.classList.add('running'); // Add the running class
      statusDiv.innerHTML = '<p>Executing pipeline... Please wait.</p>';

      const formData = new FormData(form);
      const selectedOptions = {};

      // Build a JSON object from the form data
      for (const [name, value] of formData.entries()) {
        console.log(name, value)
        if (name === 'startDate') {
            selectedOptions[name] = value;
        }
        else {
            selectedOptions[name] = value === 'true'; // Convert "true" string to boolean true
        }
      }

      try {
        const response = await fetch(apiEndpoint, {
          method: 'POST', // Use POST for triggering an action with a body
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(selectedOptions)
        });
        console.log('request body', JSON.stringify(selectedOptions))
        if (!response.ok) {
          // If the response is not OK (e.g., 404, 500), throw an error
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        statusDiv.classList.remove('running');
        statusDiv.classList.add('completed');
        statusDiv.innerHTML = `<p>Pipeline Completed</p>`;
        logButton.classList.remove('hidden')
        console.log('Pipeline result:', result);

      } catch (error) {
        statusDiv.classList.remove('running');
        statusDiv.classList.add('error');
        console.error('Error executing pipeline:', error);
        statusDiv.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
      }
    });
  }


  // --- Initialize the executors for each pipeline ---
  setupPipelineExecutor('ingest-raw-data-form', 'http://127.0.0.1:5000/api/etl/load_raw_mlb_data', 'raw-pipeline-status', 'review-raw-pipeline-btn');
  setupPipelineExecutor('update-curated-data-form', 'http://127.0.0.1:5000/api/etl/load_curated_mlb_data', 'curated-pipeline-status', 'review-curated-pipeline-btn');

  const modal = document.getElementById('log-viewer-modal');
  const closeBtn = modal.querySelector('.close-btn');
  const logTitle = document.getElementById('log-viewer-title');
  const logBody = document.getElementById('log-viewer-body');

  // Function to open the modal and fetch log data
  const openLogViewer = async (pipelineName) => {
      logTitle.textContent = `${pipelineName} Log`;
      logBody.textContent = 'Fetching log data...';
      modal.style.display = 'flex'; // Use flex to center the modal

      try {
          const response = await fetch(`/api/${pipelineName}-log`); // Assuming API endpoint like /api/ingest-log
          if (!response.ok) {
              throw new Error('Could not fetch log file.');
          }
          const logContent = await response.text();
          logBody.textContent = logContent;
      } catch (error) {
          logBody.textContent = `Error: ${error.message}`;
          console.error('Failed to fetch log:', error);
      }
  };

    // Close the modal when the user clicks the close button or outside the modal
  closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
  });

  // Add event listeners to the "View Log" buttons
  const reviewRawButtons = document.querySelectorAll('.log-btn[id$="review-raw-pipeline-btn"]'); // Select buttons ending with -review-raw-btn
  console.log('raw button: ', reviewRawButtons)
  reviewRawButtons.forEach(button => {
      button.addEventListener('click', (event) => {
          const pipelineName = button.dataset.pipeline;
          openLogViewer(pipelineName, 'raw-data'); // Call openViewer with 'raw-data' type
      });
  });

});
