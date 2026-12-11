const STORAGE_KEY = "NLWSetup@Habits"

const form = document.querySelector("#form-habits")
const nlwSetup = new NLWSetup(form)
const button = document.querySelector("header button")

button.addEventListener("click", add)
form.addEventListener("change", save)

// Adiciona o dia de hoje (formato dd/mm) na tabela de hábitos
function add() {
  const today = new Date().toLocaleDateString("pt-BR").slice(0, -5)
  const dayExists = nlwSetup.dayExists(today)

  if (dayExists) {
    alert("Dia de hoje já adicionado. 🔴")
    return
  }

  nlwSetup.addDay(today)
  save()
  alert("Dia adicionado com sucesso! ✅")
}

// Salva os dados no navegador para não perder ao recarregar a página
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nlwSetup.data))
}

// Carrega os dados salvos anteriormente
const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
nlwSetup.setData(data)
nlwSetup.load()
