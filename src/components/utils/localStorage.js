// first step get data from localStorage

const getFromLS = () => {
    const mealString = localStorage.getItem("meal");
    return mealString ? JSON.parse(mealString) : [];
};

// 3rd step saveData to LS
const saveToLS = (meal) => {
    const mealStringified = JSON.stringify(meal);
    localStorage.setItem("meal", mealStringified);
};

// 2nd step addData to localStorage
const addToLS = (id) => {
    const meal = getFromLS();
    meal.push(id);
    saveToLS(meal);
};

const removeFromLS = (id) => {
    const meal = getFromLS();
    const remainingMeal = meal.filter((idx) => idx !== id);
    saveToLS(remainingMeal);
};

export { addToLS, getFromLS, removeFromLS };
