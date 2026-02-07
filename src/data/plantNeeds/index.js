import beans from './beans.json';
import tomatoes from './tomatoes.json';
import roses from './roses.json';

const PLANTS = {
  beans: beans,
  tomatoes: tomatoes,
  roses: roses,
};

export const getPlantNeeds = (key) => {
  if (!key) return null;
  const k = key.toLowerCase();
  return PLANTS[k] || null;
};

export const listPlants = () => Object.keys(PLANTS);

export default PLANTS;
