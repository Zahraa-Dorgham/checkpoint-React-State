import React, { useState } from 'react'

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import PlayerList from './component/PlayerList';


function App() {
  const [person, setperson] = useState(
    [
      {
       
        name: "Ons Jabeur",
        bio:"Ons Jabeur, née le 28 août 1994 à Ksar Hellal en Tunisie, est une joueuse de tennis professionnelle de haut niveau, surnommée « la ministre du bonheur ». Première femme arabe et africaine à atteindre une finale de Grand Chelem (Wimbledon 2022, 2023 et US Open 2022), elle a atteint la 2e place mondiale en 2022",
        profession: "Tennis Player",
        age:"32",
        image: "https://www.lequipe.fr/_medias/img-photo-jpg/jabeur-se-qualifie-pour-la-premiere-fois-en-deuxieme-semaine-a-wimbledon-peter-van-den-berg-presse/1500000001511338/0:0,1998:1332-828-552-75/e5026.jpg",
      }
      
    ]
    
  )
  return (
    <div>
      
      <PlayerList person={person}/>

    </div>
  )
}

export default App
