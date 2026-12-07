document.addEventListener('DOMContentLoaded', () => {

    // Law Library hours LibCal API endpoint
	//const url='https://api3.libcal.com/api_hours_today.php?iid=5058&lid=12814&format=json';
	
    // Med Library hours LibCal API endpoint
    const url='https://api3.libcal.com/api_hours_today.php?iid=4073&lid=11978&format=json';

    // Columbus Library hours LibCal API endpoint
    // const url='https://api3.libcal.com/api_hours_today.php?iid=326&lid=6210&format=json';

    // UL hours LibCal API endpoint
    // const url='https://api3.libcal.com/api_hours_today.php?iid=4073&lid=6922&format=json';

	fetch(url)
	  .then(response => {
	  	if (!response.ok) throw new ERROR('Bad Response');
	  	return response.json();
	  })
	  .then(json => {
        const todaysHours = json.locations[0].rendered || '';

        // Replace a top-level menu link with <span id="top-nav-hours"></span> in title
        // with today's hours in parentheses, e.g., "(8:00am - 5:00pm)"
	  	const hoursMenuLink = document.getElementById('top-nav-hours');
        if (hoursMenuLink) {
            hoursMenuLink.insertAdjacentHTML('beforeend', '(' + todaysHours + ')');
        }
	  	
        // Replace all instances of <span class="libcal-hours"></span> inline
        // with today's hours, e.g., "8:00am - 5:00pm"
        const libcalHoursElements = document.querySelectorAll('.libcal-hours');
        libcalHoursElements.forEach(element => {
            element.textContent = todaysHours;
        });
	  })
	  .catch(error => console.error('Error fetching hours:', error));
});