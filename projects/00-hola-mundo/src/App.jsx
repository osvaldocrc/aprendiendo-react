import { TwitterFollowCard } from './TwitterFollowCard.jsx'
import './App.css'
import { useState } from 'react'

// App.jsx
export function App() {
    
    const [name, setName] = useState('reddit.com')
    //console.log('render with name', name) //Se ejecuta cada vez que cambiamos el valor
    
    const [isFollowing, setIsFollowing] = useState(false)
    console.log('[App] render with isFollowing', isFollowing)

    const users = [
        {
            name : 'Osvaldo Monge Vargas',
            userName : 'osvaldocrc',
            isFollowing: true
        },
        {
            name : 'Pedro Infante',
            userName : 'pedro',
            isFollowing: false
        },
        {
            name : 'Paco',
            userName : 'duckduckgo/gummibeer.dev',
            isFollowing: false
        },
        {
            name : 'Pepe',
            userName : 'pepe',
            isFollowing: false
        }
    ]

    //Renderizar
    return (
        <section className='App'>
            {
                users.map(({name, userName, isFollowing}) => (
                        <TwitterFollowCard
                            key={userName}
                            userName={userName}
                            initialIsFollowing={isFollowing}
                        >
                            {name}
                        </TwitterFollowCard> 
                    )
                )
            }

            {/*<TwitterFollowCard userName={name} initialIsFollowing = {isFollowing}> 
                Osvaldo Monge Vargas
            </TwitterFollowCard>
            
             <TwitterFollowCard userName="duckduckgo/gummibeer.dev" >
                Pedro Infante
            </TwitterFollowCard>

            <button onClick={()=>{setIsFollowing(!isFollowing)}}>
                cambiar estado de App
            </button>

            <button onClick={() => setName('otroDato')}>
                cambio nombre
            </button> */}    
            
        </section>
    )
}
