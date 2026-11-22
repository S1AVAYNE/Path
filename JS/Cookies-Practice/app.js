const form = document.getElementById("flight-form");

function getCookie(cookieName){
    if(document.cookie){
        const cookies = document.cookie.split("; ");
        return cookies.filter(cookie => cookie.startsWith(cookieName))[0].split("=")[1]
    }
    return null 
}

const flight = JSON.parse(getCookie("flight"))

if(flight) {
    alert(`We remind u about the booked flight: ${flight.flight}`)
}

form.addEventListener("submit", (ev) => {
    ev.preventDefault()

    const flightData = {
        fullname: form.fullname.value,
        flight: form.flight.value
    }

    const currentData = new Date()
    currentData.setMinutes(currentData.getMinutes() + 10)

    const flightDataJSON = JSON.stringify(flightData)

    document.cookie = `flight=${flightDataJSON}; expires=${currentData.toUTCString()}`
})