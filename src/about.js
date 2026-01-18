function about(){
    const contentDiv = document.querySelector('#content')
    contentDiv.textContent=''
    const teamMembers = [
        {
            name:'Chef Marco Rossi',
            position:'Executive Chef',
            description: 'Trained in Rome and Milan, Marco brings 25 years of culinary expertise to every dish he creates.'
        },
        {
            name:'Sofia Benedetti',
            position:'Pastry Chef',
            description: 'A master of Italian desserts, Sofia studied at Le Cordon Bleu and specializes in traditional dolci.'
        },
        {
            name:'Giovanni Conti',
            position:'Sommelier',
            description: 'With deep knowledge of Italian wines, Giovanni curates our selection from boutique vineyards across Italy.'
        },
    ]

    const h1 = document.createElement('h1')
    h1.textContent = 'Our Story'
    contentDiv.append(h1)

    const h2 = document.createElement('h2')
    h2.textContent='A Family Tradition'
    contentDiv.append(h2)

    contentDiv.append(document.createElement('hr'))

    const p = document.createElement('p')
    p.textContent = 'Bella Cucina was born from a dream shared by the Rossi family in 2004. After emigrating from Naples, Italy, Maria and Antonio Rossi wanted to bring the authentic flavors of their homeland to their new community. What started as a small family restaurant with just eight tables has blossomed into a beloved dining destination.'
    contentDiv.append(p)

    const p2 = document.createElement('p')
    p2.textContent = 'Every recipe served at Bella Cucina has been carefully preserved from generations past. Our pasta dough recipe dates back to Maria\'s great-grandmother, who ran a small trattoria in the streets of Naples. The marinara sauce simmering in our kitchen follows Antonio\'s father\'s exact specifications, developed over fifty years of culinary expertise.'
    contentDiv.append(p2)

    const p3 = document.createElement('p')
    p3.textContent = 'Today, we continue to honor these traditions while embracing the vibrant local food scene. We work closely with nearby farms to source the freshest seasonal ingredients, combining old-world techniques with new-world flavors to create something truly special.'
    contentDiv.append(p3)

    const h22 = document.createElement('h2')
    h22.textContent='Meet Our Team'
    contentDiv.append(h22)

    contentDiv.append(document.createElement('hr'))

    for (let teamMember of teamMembers){
        const h3 = document.createElement('h3')
        h3.textContent=teamMember.name
        contentDiv.append(h3)

        const h4 = document.createElement('h4')
        h4.textContent=teamMember.position
        contentDiv.append(h4)

        const p = document.createElement('p')
        p.textContent = teamMember.description
        contentDiv.append(p)
        contentDiv.append(document.createElement('hr'))
    }

    contentDiv.append(document.createElement('br'))
    contentDiv.append(document.createElement('br'))
    contentDiv.append(document.createElement('br'))

    const vistUsH2 = document.createElement('h2')
    vistUsH2.textContent = 'Visit Us'
    contentDiv.append(vistUsH2)

    const p4 = document.createElement('p')
    p4.textContent = 'Address: 123 Culinary Lane, Downtown District'
    contentDiv.append(p4)

    const p5 = document.createElement('p')
    p5.textContent = 'Hours: Tuesday - Sunday, 5:00 PM - 10:00 PM'
    contentDiv.append(p5)

    const p6 = document.createElement('p')
    p6.textContent = 'Phone: (555) 123-4567'
    contentDiv.append(p6)

    const p7 = document.createElement('p')
    p7.textContent = 'Email: info@bellacucina.com'
    contentDiv.append(p7)
} 

export default about