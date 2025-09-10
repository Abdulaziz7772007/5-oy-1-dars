const cardTemplateEl = document.getElementById('templateCard')
const containerEl = document.getElementById('conteiner')
const loadingEl = document.getElementById('loading')
const skelatonEl = document.getElementById('skeletons')


fetch('https://json-api.uz/api/project/fn43/cars').then((res) => {
	return res.json()
}).then((res) => {
	ui(res.data)
}).finally(() => {
	loadingEl.remove()
	skelatonEl.remove()
})


function ui(cars) {
	cars.forEach(element => {
		const clone = cardTemplateEl.cloneNode(true).content
		const titleEl = clone.querySelector('h2')
		const descripyionEl = clone.querySelector('p')
		const cotegoryEl = clone.querySelector('mark')


		titleEl.innerText = element.name
		descripyionEl.innerText = element.description
		cotegoryEl.innerText = element.category
		
		containerEl.append(clone)
	});
}