import diningImage from './photo-1517248135467-4c7edcad34c4.jpg';

function home(){
    const contentDiv = document.querySelector('#content')
    contentDiv.textContent=''
    const h1 = document.createElement('h1')
    h1.textContent = 'Bella Cucina'
    contentDiv.append(h1)
    
    const p = document.createElement('p')
    p.textContent='Nestled in the heart of the city, Bella Cucina has been delighting guests with authentic Italian cuisine for over two decades. Our passionate chefs craft each dish using time-honored recipes passed down through generations, combined with the finest locally-sourced ingredients. From our hand-rolled pasta to our wood-fired pizzas, every bite transports you to the sun-drenched hills of Tuscany.'
    contentDiv.append(p)
    
    const img = document.createElement('img')
    img.setAttribute('src',diningImage)
    img.alt = 'dinning room'
    contentDiv.append(img)
}

export default home