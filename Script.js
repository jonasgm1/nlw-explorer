/* =========================================================================
 * Habits: rastreador de hábitos
 *
 * Implementação própria (sem a biblioteca NLWSetup.js), com:
 *  - datas completas (AAAA-MM-DD), então os anos não se misturam;
 *  - dias registrados ficam salvos mesmo sem nenhum hábito marcado;
 *  - hábitos personalizáveis (criar, editar, excluir);
 *  - sequência (🔥) por hábito e progresso do dia;
 *  - backup em JSON (exportar/importar).
 * ========================================================================= */

const STORAGE_KEY = "habits@v2"
const LEGACY_KEY = "NLWSetup@Habits" // formato antigo da biblioteca do NLW

const DEFAULT_HABITS = [
  { id: "run", emoji: "🏃🏽‍♂️", name: "Correr" },
  { id: "water", emoji: "💧", name: "Beber água" },
  { id: "food", emoji: "🍎", name: "Comer bem" },
  { id: "journal", emoji: "📰", name: "Ler notícias" },
  { id: "takePills", emoji: "💊", name: "Tomar remédios" },
]

const EMOJI_SUGGESTIONS = ["🧘", "📚", "💻", "🛌", "🚴", "🥗", "🎸", "✍️", "🧹", "🚭", "🌱", "🙏"]

/* ----------------------------- Datas ----------------------------------- */

const pad = (n) => String(n).padStart(2, "0")

function toKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function fromKey(key) {
  const [y, m, d] = key.split("-").map(Number)
  return new Date(y, m - 1, d)
}

function addDays(key, amount) {
  const date = fromKey(key)
  date.setDate(date.getDate() + amount)
  return toKey(date)
}

const todayKey = () => toKey(new Date())

const weekdayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
const longFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" })

/* ----------------------------- Estado ---------------------------------- */

/**
 * state = {
 *   habits:  [{ id, emoji, name }],
 *   entries: { "2026-12-11": ["run", "water"], ... }  // dia -> hábitos feitos
 * }
 */
let state = loadState()

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (isValidState(saved)) return saved
  } catch {
    /* dados corrompidos: começa do zero */
  }

  const migrated = migrateLegacy()
  if (migrated) return migrated

  return { habits: structuredClone(DEFAULT_HABITS), entries: {} }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function isValidState(data) {
  return (
    data &&
    Array.isArray(data.habits) &&
    data.habits.every((h) => h && typeof h.id === "string" && typeof h.name === "string" && typeof h.emoji === "string") &&
    data.entries &&
    typeof data.entries === "object" &&
    Object.entries(data.entries).every(
      ([day, ids]) => /^\d{4}-\d{2}-\d{2}$/.test(day) && Array.isArray(ids)
    )
  )
}

/**
 * Converte os dados da versão do NLW ({ run: ["12-11", ...] }, sem ano)
 * para o formato novo. Datas "no futuro" são consideradas do ano anterior.
 */
function migrateLegacy() {
  let legacy
  try {
    legacy = JSON.parse(localStorage.getItem(LEGACY_KEY))
  } catch {
    return null
  }
  if (!legacy || typeof legacy !== "object" || !Object.keys(legacy).length) return null

  const today = todayKey()
  const year = new Date().getFullYear()
  const entries = {}

  for (const [habitId, days] of Object.entries(legacy)) {
    if (!Array.isArray(days)) continue
    for (const monthDay of days) {
      let key = `${year}-${monthDay}`
      if (key > today) key = `${year - 1}-${monthDay}`
      entries[key] ??= []
      entries[key].push(habitId)
    }
  }

  const migrated = { habits: structuredClone(DEFAULT_HABITS), entries }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated))
  return migrated
}

/* --------------------------- Estatísticas ------------------------------ */

const isDone = (dayKey, habitId) => state.entries[dayKey]?.includes(habitId) ?? false

/** Dias seguidos (até hoje, ou até ontem se hoje ainda não foi marcado). */
function currentStreak(habitId) {
  let day = todayKey()
  if (!isDone(day, habitId)) day = addDays(day, -1)

  let streak = 0
  while (isDone(day, habitId)) {
    streak++
    day = addDays(day, -1)
  }
  return streak
}

function totalDone(habitId) {
  return Object.values(state.entries).filter((ids) => ids.includes(habitId)).length
}

/* ---------------------------- Elementos -------------------------------- */

const $ = (selector) => document.querySelector(selector)

const form = $("#form-habits")
const habitList = $("#habit-list")
const daysContainer = $("#days")
const emptyState = $("#empty-state")
const board = $(".board")

const dialog = $("#habit-dialog")
const dialogForm = $("#habit-form")
const dialogTitle = $("#dialog-title")
const emojiInput = $("#habit-emoji")
const nameInput = $("#habit-name")
const deleteButton = $("#delete-habit")

let editingId = null // null = criando um hábito novo

/* ---------------------------- Renderização ----------------------------- */

function render() {
  renderHabits()
  renderDays()
  renderSummary()
}

function renderHabits() {
  habitList.replaceChildren(
    ...state.habits.map((habit) => {
      const streak = currentStreak(habit.id)
      const button = document.createElement("button")
      button.type = "button"
      button.className = "habit"
      button.dataset.id = habit.id
      button.title = `${habit.name}\nSequência: ${streak} dia(s) · Total: ${totalDone(habit.id)}\nClique para editar`
      button.setAttribute("aria-label", `${habit.name}, sequência de ${streak} dias. Editar hábito`)

      const emoji = document.createElement("span")
      emoji.className = "habit-emoji"
      emoji.textContent = habit.emoji
      button.append(emoji)

      if (streak > 0) {
        const badge = document.createElement("span")
        badge.className = "streak"
        badge.textContent = `🔥${streak}`
        button.append(badge)
      }
      return button
    })
  )
}

function renderDays() {
  const days = Object.keys(state.entries).sort()
  const today = todayKey()

  emptyState.hidden = days.length > 0

  daysContainer.replaceChildren(
    ...days.map((dayKey) => {
      const date = fromKey(dayKey)
      const column = document.createElement("div")
      column.className = "day"
      if (dayKey === today) column.classList.add("is-today")

      const head = document.createElement("div")
      head.className = "column-head day-head"
      head.innerHTML = `
        <span class="weekday"></span>
        <span class="date"></span>
        <button type="button" class="remove-day" data-day="${dayKey}" title="Remover este dia" aria-label="Remover dia">×</button>`
      head.querySelector(".weekday").textContent = weekdayFormat.format(date).replace(".", "")
      head.querySelector(".date").textContent = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}`
      column.append(head)

      for (const habit of state.habits) {
        const input = document.createElement("input")
        input.type = "checkbox"
        input.name = habit.id
        input.value = dayKey
        input.checked = isDone(dayKey, habit.id)
        input.setAttribute("aria-label", `${habit.name} em ${longFormat.format(date)}`)
        column.append(input)
      }
      return column
    })
  )
}

function renderSummary() {
  const today = todayKey()
  const total = state.habits.length
  const done = state.habits.filter((h) => isDone(today, h.id)).length
  const percent = total ? Math.round((done / total) * 100) : 0

  const label = longFormat.format(new Date())
  $("#today-label").textContent = label.charAt(0).toUpperCase() + label.slice(1)

  let text
  if (!(today in state.entries)) text = "Você ainda não registrou o dia de hoje."
  else if (total === 0) text = "Crie um hábito para começar."
  else if (done === total) text = `Dia completo! ${done} de ${total} hábitos 🎉`
  else text = `${done} de ${total} hábitos cumpridos hoje`

  $("#progress-text").textContent = text
  $("#progress-bar").style.width = `${percent}%`
  $(".progress").setAttribute("aria-valuenow", percent)
}

function scrollToEnd() {
  board.scrollTo({ left: board.scrollWidth, behavior: "smooth" })
}

/* ------------------------------ Toast ---------------------------------- */

let toastTimer
function toast(message) {
  const el = $("#toast")
  el.textContent = message
  el.classList.add("show")
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800)
}

/* ------------------------------ Ações ---------------------------------- */

function registerToday() {
  const today = todayKey()
  if (today in state.entries) {
    toast("O dia de hoje já está registrado 🙂")
    scrollToEnd()
    return
  }
  state.entries[today] = []
  saveState()
  render()
  scrollToEnd()
  toast("Dia registrado! Bora marcar os hábitos ✅")
}

function toggleHabit(input) {
  const { name: habitId, value: dayKey, checked } = input
  const done = new Set(state.entries[dayKey] ?? [])
  checked ? done.add(habitId) : done.delete(habitId)
  state.entries[dayKey] = [...done]
  saveState()
  renderHabits()
  renderSummary()
}

function removeDay(dayKey) {
  const label = longFormat.format(fromKey(dayKey))
  if (!confirm(`Remover o dia ${label}? As marcações desse dia serão apagadas.`)) return
  delete state.entries[dayKey]
  saveState()
  render()
  toast("Dia removido")
}

/* ---------------------------- Hábitos ---------------------------------- */

function firstGrapheme(text) {
  const trimmed = text.trim()
  if (!trimmed) return ""
  if (window.Intl?.Segmenter) {
    const [first] = new Intl.Segmenter("pt-BR", { granularity: "grapheme" }).segment(trimmed)
    return first.segment
  }
  return [...trimmed][0]
}

function slugify(text) {
  const base = text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return `${base || "habito"}-${Date.now().toString(36)}`
}

function openHabitDialog(habitId = null) {
  editingId = habitId
  const habit = state.habits.find((h) => h.id === habitId)

  dialogTitle.textContent = habit ? "Editar hábito" : "Novo hábito"
  emojiInput.value = habit?.emoji ?? ""
  nameInput.value = habit?.name ?? ""
  deleteButton.hidden = !habit
  dialog.showModal()
  ;(habit ? nameInput : emojiInput).focus()
}

function saveHabit() {
  const emoji = firstGrapheme(emojiInput.value)
  const name = nameInput.value.trim()
  if (!emoji || !name) return

  if (editingId) {
    const habit = state.habits.find((h) => h.id === editingId)
    Object.assign(habit, { emoji, name })
    toast("Hábito atualizado")
  } else {
    state.habits.push({ id: slugify(name), emoji, name })
    toast(`${emoji} ${name} adicionado!`)
  }
  saveState()
  render()
}

function deleteHabit() {
  const habit = state.habits.find((h) => h.id === editingId)
  if (!habit) return
  if (!confirm(`Excluir "${habit.name}"? O histórico desse hábito também será apagado.`)) return

  state.habits = state.habits.filter((h) => h.id !== habit.id)
  for (const day of Object.keys(state.entries)) {
    state.entries[day] = state.entries[day].filter((id) => id !== habit.id)
  }
  saveState()
  render()
  toast("Hábito excluído")
}

/* ----------------------------- Backup ---------------------------------- */

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `habits-backup-${todayKey()}.json`
  link.click()
  URL.revokeObjectURL(url)
  toast("Backup exportado")
}

async function importData(file) {
  try {
    const data = JSON.parse(await file.text())
    if (!isValidState(data)) throw new Error("formato inválido")
    if (!confirm("Importar este backup? Os dados atuais serão substituídos.")) return
    state = data
    saveState()
    render()
    toast("Backup importado com sucesso")
  } catch {
    toast("Arquivo inválido: escolha um backup exportado pelo Habits")
  }
}

/* ----------------------------- Eventos --------------------------------- */

$("#register-day").addEventListener("click", registerToday)
$("#new-habit").addEventListener("click", () => openHabitDialog())
$("#export-data").addEventListener("click", exportData)

$("#import-file").addEventListener("change", (event) => {
  const [file] = event.target.files
  if (file) importData(file)
  event.target.value = ""
})

form.addEventListener("change", (event) => {
  if (event.target.matches("input[type=checkbox]")) toggleHabit(event.target)
})

form.addEventListener("click", (event) => {
  const habitButton = event.target.closest(".habit")
  if (habitButton) return openHabitDialog(habitButton.dataset.id)

  const removeButton = event.target.closest(".remove-day")
  if (removeButton) removeDay(removeButton.dataset.day)
})

dialog.addEventListener("close", () => {
  if (dialog.returnValue === "save") saveHabit()
  if (dialog.returnValue === "delete") deleteHabit()
  dialog.returnValue = ""
})

$("#emoji-suggestions").append(
  ...EMOJI_SUGGESTIONS.map((emoji) => {
    const button = document.createElement("button")
    button.type = "button"
    button.textContent = emoji
    button.setAttribute("aria-label", `Usar ${emoji}`)
    button.addEventListener("click", () => {
      emojiInput.value = emoji
      nameInput.focus()
    })
    return button
  })
)

// Atualiza o resumo se a página ficar aberta e o dia virar
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) render()
})

render()
scrollToEnd()
