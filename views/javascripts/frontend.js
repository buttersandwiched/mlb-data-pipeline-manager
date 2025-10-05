document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById('searchInput');
  const table = document.getElementById("dataTable");
  const tbody = table.querySelector("tbody");
  const allRows = Array.from(tbody.querySelectorAll("tr"));

  const rowsPerPage = 20; // Changed to 10 for easier testing with limited example rows
  let currentPage = 1;
  let filteredRows = []; // To store rows that match the search filter

  const prevButton = document.getElementById("prevPage");
  const nextButton = document.getElementById("nextPage");
  const pageNumbersSpan = document.getElementById("pageNumbers");

  table.addEventListener('click', function(event) {
        // Find the closest table row (<tr>) that was clicked
      const clickedRow = event.target.closest('tr');
      console.log("clickedRow", clickedRow)
      // Check if a row was actually clicked and it's not the header row
      if (clickedRow) {
          // Toggle the 'expanded' class on the clicked row
          clickedRow.classList.toggle('expanded');
      }
  });

  // --- Search Functionality ---
  function applySearchFilter() {
    const filterText = searchInput.value.toUpperCase();
    filteredRows = allRows.filter(row => {
      // Check if any cell in the row contains the filter text
      const cells = row.getElementsByTagName('td');
      for (let i = 0; i < cells.length; i++) {
        const cellText = cells[i].textContent || cells[i].innerText;
        if (cellText.toUpperCase().includes(filterText)) {
          return true; // Row matches
        }
      }
      return false; // Row does not match
    });

    // After filtering, reset pagination to the first page and display
    currentPage = 1;
    displayPage(currentPage);
  }

  // --- Pagination Functionality ---
  function displayPage(page) {
    const rowsToDisplay = filteredRows.length > 0 ? filteredRows : allRows; // Use filtered or all rows
    const totalPages = Math.ceil(rowsToDisplay.length / rowsPerPage);

    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;

    // First, hide all rows
    allRows.forEach(row => (row.style.display = "none"));

    // Then, show only the rows that are filtered AND within the current page range
    for (let i = startIndex; i < endIndex && i < rowsToDisplay.length; i++) {
      rowsToDisplay[i].style.display = ""; // Show the row
    }

    updatePaginationControls(totalPages);
  }

  function updatePaginationControls(totalPages) {
    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
    pageNumbersSpan.textContent = `Page ${currentPage} of ${totalPages}`;
  }

  // --- Event Listeners ---
  searchInput.addEventListener('keyup', applySearchFilter); // Real-time search

  prevButton.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      displayPage(currentPage);
    }
  });

  nextButton.addEventListener("click", () => {
    const rowsToDisplay = filteredRows.length > 0 ? filteredRows : allRows;
    const totalPages = Math.ceil(rowsToDisplay.length / rowsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      displayPage(currentPage);
    }
  });

  // --- Initial Setup ---
  // Initialize filteredRows to all rows initially
  filteredRows = [...allRows];
  displayPage(currentPage); // Display the first page

  // --- Delete Button Functionality ---
  table.addEventListener('click', async function(event) {
    if (event.target.classList.contains('baseball-delete-button')) {
        const playerId = event.target.dataset.id;

        if (confirm(`Are you sure you want to delete player with ID ${playerId}?`)) {
            try {
                const response = await fetch(`/player/${playerId}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                console.log(response);
                if (response.ok) {
                    console.log(`Player with ID ${playerId} deleted successfully.`);
                    // Remove from DOM
                    event.target.closest('tr').remove();

                    // Crucial: Update the in-memory 'allRows' array and then re-render
                    // Find and remove the deleted row from allRows
                    const index = allRows.findIndex(row => row.dataset.rowId === playerId);
                    if (index > -1) {
                        allRows.splice(index, 1);
                    }
                    // Re-apply search filter (if any) and then re-paginate
                    applySearchFilter();

                } else {
                    const errorData = await response.json();
                    console.error('Failed to delete player:', errorData.message);
                    alert(`Error deleting player: ${errorData.message}`);
                }
            } catch (error) {
                console.error('Network error or unexpected:', error);
                alert('A network error occurred or the server is unreachable.');
            }
        }
    }
  });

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

      statusDiv.innerHTML = '<p>Executing pipeline... Please wait.</p>';

      const formData = new FormData(form);
      const selectedOptions = {};

      // Build a JSON object from the form data
      for (const [name, value] of formData.entries()) {
        selectedOptions[name] = value === 'true'; // Convert "true" string to boolean true
      }

      try {
        const response = await fetch(apiEndpoint, {
          method: 'POST', // Use POST for triggering an action with a body
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(selectedOptions)
        });

        if (!response.ok) {
          // If the response is not OK (e.g., 404, 500), throw an error
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json(); // Assuming the backend returns JSON
        statusDiv.innerHTML = `<p style="color: green;">Pipeline executed successfully!</p>`;
        console.log('Pipeline result:', result);

      } catch (error) {
        console.error('Error executing pipeline:', error);
        statusDiv.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
      }
    });
  }
  // --- Initialize the executors for each pipeline ---
  setupPipelineExecutor('ingest-raw-data-form', 'http://127.0.0.1:5000/api/etl/load_raw_mlb_data', 'ingest-status', 'review-pipeline-btn');

});
