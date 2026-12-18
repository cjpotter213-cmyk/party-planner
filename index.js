//State Variables

let events = [];

let selectedEvent;

// Updates state with all of the artists
const getEvents = async () => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2610-FTB-CT-WEB-PT/events",
    );
    const { data } = await response.json();

    events = data;

    render();
  } catch (error) {
    console.error(error);
  }
};

//Updates state with single event
const singleEvent = async (id) => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2610-FTB-CT-WEB-PT/events/${id}`,
    );
    const { data } = await response.json();

    selectedEvent = data;

    render();
  } catch (error) {
    console.error(error);
  }
};

// ** COMPONENTS ** //

//Creates a list item for each event from the state to be placed into the unordered list
const eventListItem = (event) => {
  const $li = document.createElement("li");
  $li.innerHTML = `
<a>${event.name}</a>
`;

  $li.addEventListener("click", () => singleEvent(event.id));

  return $li;
};

//Creates the unordered list from the state and inputs all of the list items as it's children
const eventList = () => {
  const $ul = document.createElement("ul");

  const items = events.map(eventListItem);

  $ul.replaceChildren(...items);

  return $ul;
};

//Puts the information about the selected event
const eventDetails = () => {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.innerText = "Please select an artist to view the details";

    return $p;
  } else if (selectedEvent) {
    const $div = document.createElement("div");
    $div.classList.add("selected-info");
    $div.innerHTML = `
<h3>${selectedEvent.name} ${selectedEvent.id}</h3>
<p>Date/Time: ${selectedEvent.date}</p>
<p>Location: ${selectedEvent.location}</p>
<p>Description: ${selectedEvent.description}</p>
`;

    return $div;
  }
};

// ** RENDER ** //
const render = () => {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Party Planner</h1>
    <div>
    <h2>Upcoming Parties</h2>
    <eventList></eventList>
    </div>
     <div id="selectedEvent">
    <h2>Event Details</h2>
    <eventDetails></eventDetails>
    </div>
    `;

  $app.querySelector("eventList").replaceWith(eventList());
  $app.querySelector("eventDetails").replaceWith(eventDetails());
};

async function init() {
  await getEvents();
  render();
}

init();
