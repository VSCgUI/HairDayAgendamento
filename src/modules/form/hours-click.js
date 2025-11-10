export function hoursClick(){
    const hours = document.querySelectorAll(".hour.available")

    hours.forEach((avaliable) => {
        avaliable.addEventListener("click", (selected) => {
            // Remove a classe hour-selected de todas as li não selecionadas
            hours.forEach((hour) => {
                hour.classList.remove("hour-selected")
            })

            // Adciona a classe na li selecionada
            selected.target.classList.add("hour-selected")
        })
    })
}