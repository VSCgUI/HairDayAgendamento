import {scheduleFetchByDay} from "../../services/schedule-fetch-by-day.js"
import {scheduleShow} from "../schedules/show.js"
import {hoursLoad} from "../form/hours-load.js"

const selectedDate = document.getElementById("date")
export async function schedulesDay(){
    // Obtem a data do input
    const date = selectedDate.value

    // Buscar na API os agendamentos para carregar ao lado direitor da tela
    const dailySchedules = await scheduleFetchByDay({date})

    // Exibe os agendamentos
    scheduleShow({dailySchedules})

    hoursLoad({date, dailySchedules})
}