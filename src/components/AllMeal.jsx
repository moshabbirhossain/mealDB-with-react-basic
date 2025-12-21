import PropTypes from "prop-types";
const AllMeal = ({ newMeal, handleRemoveMeal }) => {
    return (
        <div>
            <h1 className="text-center text-xl font-medium mt-6">
                This is all meal section
            </h1>
            <div className="grid grid-cols-2 lg:grid-cols-4 place-items-center">
                {newMeal.map((item) => (
                    <div
                        key={item.idMeal}
                        className="card w-60 bg-base-700 shadow-lg image-full m-4"
                    >
                        <figure>
                            <img src={item.strMealThumb} alt="Shoes" />
                        </figure>
                        <div className="card-body">
                            <p>{item.idMeal}</p>
                            <h2 className="card-title">{item.strMeal}</h2>
                            <h2>{item.strCategory}</h2>
                            <h2>{item.strArea}</h2>
                            <button
                                onClick={() => handleRemoveMeal(item.idMeal)}
                                className="btn btn-error"
                            >
                                Remove Meal
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

AllMeal.propTypes = {
    newMeal: PropTypes.array.isRequired,
    handleRemoveMeal: PropTypes.func.isRequired,
};

export default AllMeal;
