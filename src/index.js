
import menu from './assets/menu.json'
import info from './assets/info.json'
import about from './assets/about.json'
import "./style.css"
import hobbitHouse from './assets/background.jpg'


const Display = (function(){
    
    const header = document.querySelector('.header')
    const content = document.getElementById('content')

    const renderBackground = function(){
        document.body.style.backgroundImage = `url(${hobbitHouse})`
        document.body.style.backgroundSize = 'cover'
        document.body.style.backgroundRepeat = 'no-repeat'
        document.body.style.backgroundPosition = 'center'
        document.body.style.backgroundAttachment = 'fixed'
        document.body.style.height = '100vh'
        document.body.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${hobbitHouse})`
    }

    const displayHome = function (){
        const restaurantTitle = document.createElement('h1')
        const restaurantDescription = document.createElement('p')
        const addressHeading = document.createElement('h2')
        const restaurantAddress = document.createElement('p')
        const hoursHeading = document.createElement('h2')
        const restaurantHours = iterateHour()
        const contactHeading = document.createElement('h2')
        const restaurantContact = document.createElement('p')
        const homeDiv = document.createElement('div')
        
        homeDiv.classList.add('home')
        
        restaurantTitle.textContent = info.name
        restaurantDescription.textContent = info.description
        addressHeading.textContent = 'Address'
        restaurantAddress.textContent = info.address
        hoursHeading.textContent = 'Hours'
        contactHeading.textContent = 'Contact'
        restaurantContact.textContent = info.contact
        
        homeDiv.appendChild(restaurantTitle)
        homeDiv.appendChild(restaurantDescription)
        homeDiv.appendChild(addressHeading)
        homeDiv.appendChild(restaurantAddress)
        homeDiv.appendChild(hoursHeading)
        homeDiv.appendChild(restaurantHours)
        homeDiv.appendChild(contactHeading)
        homeDiv.appendChild(restaurantContact)

        clearCurrentPage()
        content.appendChild(homeDiv)
    }
    const displayMenu = function (){
        const menuDiv = document.createElement('div')
        const menuTitle = document.createElement('h1')
        
        const appetizerHeading = document.createElement('h2')
        const mainHeading = document.createElement('h2')
        const dessertHeading = document.createElement('h2')

        menuTitle.textContent = 'Menu'
        appetizerHeading.textContent = 'Appetizers'
        mainHeading.textContent = 'Main'
        dessertHeading.textContent = 'Dessert'

        const [appetizerList, mainList, dessertList] = iterateMenu()

        menuDiv.classList.add('menu')
        menuDiv.appendChild(menuTitle)
        menuDiv.appendChild(appetizerHeading)
        menuDiv.appendChild(appetizerList)
        menuDiv.appendChild(mainHeading)
        menuDiv.appendChild(mainList)
        menuDiv.appendChild(dessertHeading)
        menuDiv.appendChild(dessertList)

        clearCurrentPage()
        content.appendChild(menuDiv)
    }
    const displayAbout = function (){
        const aboutDiv = document.createElement('div')
        const aboutTitle = document.createElement('h1')
        aboutTitle.textContent = 'About'
        aboutDiv.classList.add('about')
        aboutDiv.appendChild(aboutTitle)
        for (let info in about){
            const aboutHeader = document.createElement('h2')
            const aboutDescription = document.createElement('p')
            aboutHeader.textContent = info
            aboutDescription.textContent = about[info]
            aboutDiv.appendChild(aboutHeader)
            aboutDiv.appendChild(aboutDescription)    
        }
        clearCurrentPage()
        content.appendChild(aboutDiv)
    }
    const clearCurrentPage = function (){
        content.innerHTML = ''
    }


    renderBackground()
    displayHome()

    header.addEventListener('click', (e)=>{
        const button = e.target.id
        switch (button){
            case 'home':
                displayHome()
                break;
            case 'menu':
                displayMenu()
                break;
            case 'about':
                displayAbout()
                break;

        }
        
    })
}())

function iterateHour() {
    const hoursList = document.createElement('ul')
    const hours = info.hours
    for (let day in hours){
        const time = hours[day]
        const timeList = document.createElement('li')
        const timeListSpan = document.createElement('span')
        timeList.textContent = `${day}: `
        timeListSpan.textContent = `${time}`
        timeList.appendChild(timeListSpan)
        hoursList.appendChild(timeList)
    }
    return hoursList
}
function iterateMenu() {
const appetizerList = document.createElement('ul')
    const mainList = document.createElement('ul')
    const dessertList = document.createElement('ul')
    menu.forEach((item)=>{
        const menuItem = document.createElement('li')
        const menuDescription = document.createElement('p')
        menuDescription.textContent = item.description
        menuItem.textContent = `${item.name} - $${item.price}`
        menuItem.appendChild(menuDescription)
        switch (item.type){
            case 'appetizer':
                appetizerList.appendChild(menuItem)
                break;
            case 'main':
                mainList.appendChild(menuItem)
                break;
            case 'dessert':
                dessertList.appendChild(menuItem)
                break;
        }
    })

    return [appetizerList, mainList, dessertList]
}

