function getLastSunday(d) {
    let t = new Date(d);
    t.setDate(t.getDate() - t.getDay());
    return t;
}

function getSunUntil26(){
    let lastSunday = getLastSunday(new Date());
    let sundays = [lastSunday];
    while (lastSunday < new Date("January 1 2026")) {
        lastSunday.setDate(lastSunday.getDate() + 7)
        sundays.push(lastSunday);
    }
    return sundays;

}
function createSchedule(){
    let rows = getSunUntil26();
    console.log(rows);
    let table = document.getElementById('schedule');
    console.log(table);
    rows.forEach((row, index) => {
        table.insertRow(index + 1)
        table.rows[index+1].cells[0] = row
        for (let i = 1; i < rows.length; i++) {

        }
    })
    return table;
}
createSchedule();