import { useEffect, useState } from "react";
import AllMeal from "./AllMeal";
import { addToLS, getFromLS, removeFromLS } from "./utils/localStorage";

const MealDB = () => {
    const [search, setSearch] = useState("");
    const [getData, setGetData] = useState([]);
    const [meal, setMeal] = useState([]);
    useEffect(() => {
        fetch("https://www.themealdb.com/api/json/v1/1/search.php?s")
            .then((response) => response.json())
            .then((data) => {
                setGetData(data.meals || []);
            });
    }, []);

    // filter meals
    const filteredMeals = getData.filter((item) => {
        return item.strMeal.toLowerCase().includes(search);
    });

    useEffect(() => {
        const mealIds = getFromLS();
        const meal = [];
        for (const id of mealIds) {
            const item = getData.find((item) => item.idMeal === id);
            if (item) {
                meal.push(item);
            }
        }
        setMeal(meal);
    }, [getData]);

    function handleAddMeal(item) {
        console.log("add meal button clicked");
        const exists = meal.find((m) => m.idMeal === item.idMeal);
        if (exists) return alert("This meal had been already added");
        const newMeal = [...meal, item];
        setMeal(newMeal);
        addToLS(item.idMeal);
    }

    const handleRemoveMeal = (id) => {
        // remove from ui
        const remainingMeal = meal.filter((item) => item.idMeal !== id);
        setMeal(remainingMeal);
        // remove from ls
        removeFromLS(id);
    };
    return (
        <div>
            <AllMeal newMeal={meal} handleRemoveMeal={handleRemoveMeal} />

            <div className="text-center">
                <h1 className="pt-10 text-center text-xl font-medium">
                    Latest Recipes
                </h1>
                <div>
                    <input
                        type="search"
                        name=""
                        id=""
                        placeholder="Enter Recipe Name"
                        className="text-center border rounded-xl shadow-lg outline-none py-2 px-4 mt-4 mb-10"
                        onChange={(e) =>
                            setSearch(e.target.value.toLocaleLowerCase())
                        }
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 place-items-center">
                {filteredMeals.map((item) => (
                    <div
                        key={item.idMeal}
                        className="card w-60 bg-base-200 shadow-xl m-8"
                    >
                        <div className="card-body">
                            <p>{item.idMeal}</p>
                            <h2 className="card-title">{item.strMeal}</h2>
                        </div>
                        <figure>
                            <img
                                src={item.strMealThumb}
                                alt="Shoes"
                                className="w-full h-40"
                            />
                        </figure>
                        <button
                            onClick={() => handleAddMeal(item)}
                            className="btn btn-accent rounded-t-none"
                        >
                            Add meal
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MealDB;
