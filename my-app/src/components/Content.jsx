import React from "react";
import '../styles.scss';
import Locations from './content/Locations.jsx'
import Cars from './content/Cars.jsx'

const Content = () => {
  return (
    <div>
        <Locations />
        <Cars />
    </div>
  );
};

export default Content;