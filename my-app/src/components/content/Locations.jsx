import React from "react";
import '../../styles.scss';

const Locations = () => {
    const locations = [
  { name: "Auto centar Gavrić", city: "Novi Sad", address: "Gaudijeva 13" },
  { name: "Auto centar Ivković", city: "Novi Sad", address: "Mihaila Pupina 2" },
  { name: "Auto centar Klisa", city: "Novi Sad", address: "Ilije Birčanina 23" },
  { name: "Auto Centar Liman", city: "Novi Sad", address: "Pabla Pikasa 3" }
];
  return (
    <section className="sellers">
        <h1>Prodajne lokacije</h1>
        <div className="locations">
          <div>
            <h2>Auto centar Gavrić</h2>
            <p>Adresa: <span>Gaudijeva 13, Novi Sad</span></p>
          </div>
          <div>
            <h2>Auto centar Ivković</h2>
            <p>Adresa: <span>Mihaila Pupina 2, Novi Sad</span></p>
          </div>
          <div>
            <h2>Auto centar Klisa</h2>
            <p>Adresa: <span>Ilije Birčanina 23, Novi Sad</span></p>
          </div>
          <div>
            <h2>Auto Centar Liman</h2>
            <p>Adresa: <span>Pabla Pikasa 3, Novi Sad</span></p>
          </div>
        </div>
      </section>
  );
};

export default Locations;