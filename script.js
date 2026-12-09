const list = document.querySelector("#starred");
const status = document.querySelector("#status");

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load repositories: ${response.status}`);
    }
    return response.json();
  })
  .then((events) => {
    for (const event of events) {
      const item = document.createElement("li");
      item.textContent = `${event.name} - starred ${event.starred}`;
      list.appendChild(item);
    }
    status.textContent = events.length ? "" : "No starred repositories yet.";
  })
  .catch((error) => {
    console.error(error);
    status.textContent = "Could not load starred repositories.";
  });
