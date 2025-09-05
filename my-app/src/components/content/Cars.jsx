import React, { useState } from "react";
import '../../styles.scss';

const Cars = (fillDetails) => {
    const cars = [
  {
    id: "dream",
    model: { code: "dream", name: "Dream Car" },
    image: "https://i.ibb.co/v4TJT978/blue-car.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#4776ba",
    finish: "sjajna",
    price: { fromEUR: 7899, toEUR: 43799 }
  },
  {
    id: "nido",
    model: { code: "nido", name: "Nidorino" },
    image: "https://i.ibb.co/tPJPSQK6/renault1.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "dizel",
    colorHex: "#9aa0a6",
    finish: "sjajna",
    price: { fromEUR: 40639, toEUR: 58927 }
  },
  {
    id: "bulba",
    model: { code: "bulba", name: "Bulbasaur" },
    image: "https://i.ibb.co/hFqJfRNr/renault2.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "hibrid",
    colorHex: "#b3b3b3",
    finish: "mat",
    price: { fromEUR: 27629, toEUR: 40062 }
  },
  {
    id: "mar",
    model: { code: "mar", name: "Mareep" },
    image: "https://i.ibb.co/gLwnYZqs/renault3.png",
    engines: ["benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#c0392b",
    finish: "sjajna",
    price: { fromEUR: 3679, toEUR: 5335 }
  },
  {
    id: "char",
    model: { code: "char", name: "Charizard" },
    image: "https://i.ibb.co/vvKK2s4K/renault4.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#2c3e50",
    finish: "mat",
    price: { fromEUR: 22199, toEUR: 32189 }
  }
];

  const [car, setCar] = useState(cars[0]);

  return (
    <section className="cars">
          <div id="dream-car">
            <img src="https://i.ibb.co/v4TJT978/blue-car.png" />
            <div id="description">
              
              <div><h4>Izračunaj cenu svog auta iz snova</h4></div>
              <div><p>Počevši od: {car ? car.price.fromEUR : cars[0].price.fromEUR}€</p></div>
              <div><p>Model automobila: </p><p>{car ? car.model.name : cars[0].model.name}</p></div>
              <div><p>Tip motora: </p><p>{car ? car.defaultEngine : cars[0].defaultEngine}</p></div>
              <div><p>Boja automobila: </p><div style={{margin: "0", display: "flex", alignItems: "center"}}><div id="dream-color" style={{width: "1rem", height: "1rem", backgroundColor: car ? car.colorHex : cars[0].colorHex}}></div><p>{car ? car.colorHex : cars[0].colorHex}</p></div></div>
              <div><p>Tip boje automobila: </p><p>{car ? car.finish : cars[0].finish}</p></div>
              <div><p>Opseg cene: </p><p>{car ? car.price.fromEUR : cars[0].price.fromEUR}€ - {car ? car.price.toEUR : cars[0].price.toEUR}€</p></div>
              <div><p>Kontakt mejl: </p><p>primer@email.com</p></div>
            </div>
          </div>
        <div className="offers">
          {cars.map(c => (
            <div key={c.id} onClick={() => setCar(c)}>
                <img src={c.image} />
                <p>Već od {c.price.fromEUR}€</p>
            </div>
          ))}
        </div>
      </section>
  );
};

export default Cars;