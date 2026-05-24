import './style.css'
import dayjs from 'dayjs'

const przyciskWyslij = document.getElementById('przyciskWyslij')
const przyciskZamknij = document.getElementById('przyciskZamknij')
const oknoWynikow = document.getElementById('oknoWynikow')
const tekstWyniku = document.getElementById('tekstWyniku')
const tekstTygodni = document.getElementById('tekstTygodni')

przyciskWyslij.addEventListener('click', () => {
  const dzien = document.getElementById('dzien').value
  const miesiac = document.getElementById('miesiac').value

  if (!dzien || !miesiac) {
    alert('Wpisz dzień i miesiąc!')
    return
  }

  const dzisiaj = dayjs()
  const obecnyRok = dzisiaj.year()
  const miesiacPad = String(miesiac).padStart(2, '0')
  const dzienPad = String(dzien).padStart(2, '0')

  const urodzinyWTymRoku = dayjs(`${obecnyRok}-${miesiacPad}-${dzienPad}`)
  const czyDzisiajUrodziny = dzisiaj.format('MM-DD') === urodzinyWTymRoku.format('MM-DD')

  if (czyDzisiajUrodziny) {
    tekstWyniku.textContent = 'Minęło 0 dni od Twoich urodzin. Wszystkiego najlepszego! 🎉'
    tekstTygodni.textContent = ''
  } else {
    const minięteDni = dzisiaj.diff(urodzinyWTymRoku, 'day')
    tekstWyniku.textContent = `Od Twoich urodzin minęło: ${Math.abs(minięteDni)} dni.`

    let nastepneUrodziny = urodzinyWTymRoku
    if (dzisiaj.isAfter(urodzinyWTymRoku) || dzisiaj.isSame(urodzinyWTymRoku, 'day')) {
      nastepneUrodziny = dayjs(`${obecnyRok + 1}-${miesiacPad}-${dzienPad}`)
    }

    const tygodniDo = nastepneUrodziny.diff(dzisiaj, 'week')

    if (tygodniDo === 0) {
      tekstTygodni.textContent = 'Masz urodziny w tym tygodniu! 🎈'
    } else {
      tekstTygodni.textContent = `Do Twoich urodzin pozostało: ${tygodniDo} tygodni.`
    }
  }

  oknoWynikow.showModal()
})

przyciskZamknij.addEventListener('click', () => {
  oknoWynikow.close()
})