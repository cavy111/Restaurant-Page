function menu(){
    const contentDiv = document.querySelector('#content')
    contentDiv.textContent=''
    const menu = [
        {
            group:'Antipasti',
            meal: [
                {
                    name:'Bruschetta al Pomodoro',
                    price:'$12',
                    description:'Toasted artisan bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil'
                },
                {
                    name:'Caprese Salad',
                    price:'$14',
                    description:'Fresh mozzarella, heirloom tomatoes, and basil drizzled with balsamic reduction'
                },
                {
                    name:'Calamari Fritti',
                    price:'$16',
                    description:'Lightly fried calamari served with marinara sauce and lemon wedges'
                },
            ],            
        },
        {
            group:'Primi & Secondi',
            meal: [
                {
                    name:'Spaghetti Carbonara',
                    price:'$22',
                    description:'Classic Roman pasta with pancetta, eggs, Pecorino Romano, and black pepper'
                },
                {
                    name:'Risotto ai Funghi',
                    price:'$24',
                    description:'Creamy Arborio rice with wild mushrooms, white wine, and Parmigiano-Reggiano'
                },
                {
                    name:'Osso Buco alla Milanese',
                    price:'$38',
                    description:'Braised veal shanks in white wine and vegetables, served with saffron risotto'
                },
            ],            
        },
        {
            group:'Dolci',
            meal: [
                {
                    name:'Tiramisu',
                    price:'$10',
                    description:'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream'
                },
                {
                    name:'Panna Cotta',
                    price:'$9',
                    description:'Silky vanilla custard topped with mixed berry compote'
                },
                {
                    name:'Cannoli Siciliani',
                    price:'$11',
                    description:'Crispy pastry shells filled with sweet ricotta and chocolate chips'
                },
            ],            
        }
    ]
    
    const h1 = document.createElement('h1')
    h1.textContent='Our Menu'
    contentDiv.append(h1)

    for (let menuItem of menu){
        const h2 = document.createElement('h2')
        h2.textContent=menuItem.group
        h2.style.marginBottom = '10px'
        contentDiv.append(h2)

        contentDiv.append(document.createElement('hr'))

        for (let meal of menuItem.meal){
            const h3 = document.createElement('h3')
            h3.textContent = meal.name
            contentDiv.appendChild(h3)

            const span = document.createElement('span')
            span.textContent = meal.price
            contentDiv.append(span)

            const p = document.createElement('p')
            p.textContent = meal.description
            contentDiv.append(p)
            contentDiv.append(document.createElement('hr'))
        }
        

    }


}

export default menu