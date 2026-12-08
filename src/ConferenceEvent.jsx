import { useState } from "react";
import PropTypes from "prop-types";
import "./ConferenceEvent.css";
import TotalCost from "./TotalCost";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "./venueSlice";
import { incrementAvQuantity, decrementAvQuantity } from "./avSlice";
import { toggleMealSelection } from "./mealsSlice";
import {
    AUDITORIUM,
    MAX_AUDITORIUMS,
    calculateSectionCost,
    buildSelectedItems,
    lineSubtotal,
} from "./costs";

// Detalle de lo elegido (tabla de venue, add-ons y comidas)
const ItemsDisplay = ({ items, numberOfPeople }) => (
    <div className="display_box1">
        {items.length === 0 && <p>No items selected</p>}
        {items.length > 0 && (
            <table className="table_item_data">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Unit Cost</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={`${item.type}-${item.name}`}>
                            <td>{item.name}</td>
                            <td>${item.cost}</td>
                            <td>{item.type === "meals" ? `For ${numberOfPeople} people` : item.quantity}</td>
                            <td>${lineSubtotal(item, numberOfPeople)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
);

ItemsDisplay.propTypes = {
    items: PropTypes.array.isRequired,
    numberOfPeople: PropTypes.number.isRequired,
};


const ConferenceEvent = () => {
    const [showItems, setShowItems] = useState(false);
    const [numberOfPeople, setNumberOfPeople] = useState(1);
    const venueItems = useSelector((state) => state.venue);
    const avItems = useSelector((state) => state.av);
    const dispatch = useDispatch();
    const remainingAuditoriumQuantity = MAX_AUDITORIUMS - venueItems.find(item => item.name === AUDITORIUM).quantity;
    const mealsItems = useSelector((state) => state.meals);

    const handleToggleItems = () => {
        setShowItems(!showItems);
    };

    const handleAddToCart = (index) => {
        if (venueItems[index].name === AUDITORIUM && venueItems[index].quantity >= MAX_AUDITORIUMS) {
          return; 
        }
        dispatch(incrementQuantity(index));
      };
    
    const handleRemoveFromCart = (index) => {
        if (venueItems[index].quantity > 0) {
          dispatch(decrementQuantity(index));
        }
    };

    // Funciones completadas para despachar las acciones de AV
    const handleIncrementAvQuantity = (index) => {
        dispatch(incrementAvQuantity(index));
    };

    const handleDecrementAvQuantity = (index) => {
        dispatch(decrementAvQuantity(index));
    };

    const handleMealSelection = (index) => {
        dispatch(toggleMealSelection(index));
    };

    const items = buildSelectedItems(venueItems, avItems, mealsItems);

    // 1. Primero calculamos los costos individuales
    const venueTotalCost = calculateSectionCost("venue", venueItems);
    const avTotalCost = calculateSectionCost("av", avItems);
    const mealsTotalCost = calculateSectionCost("meals", mealsItems, numberOfPeople);

    // 2. Luego armamos el objeto agrupador
    const totalCosts = {
        venue: venueTotalCost,
        av: avTotalCost,
        meals: mealsTotalCost,
    };

    const navigateToProducts = (idType) => {
        if (idType == '#venue' || idType == '#addons' || idType == '#meals') {
          if (showItems) { // Check if showItems is false
            setShowItems(!showItems); // Toggle showItems to true only if it's currently false
          }
        }
    }

    return (
        <>
            <nav className="navbar_event_conference">
                <div className="company_logo">Conference Expense Planner</div>
                <div className="left_navbar">
                    <div className="nav_links">
                        <a href="#venue" onClick={() => navigateToProducts("#venue")} >Venue</a>
                        <a href="#addons" onClick={() => navigateToProducts('#addons')}>Add-ons</a>
                        <a href="#meals" onClick={() => navigateToProducts('#meals')}>Meals</a>
                    </div>
                    <button className="details_button" onClick={handleToggleItems}>
                        Show Details
                    </button>
                </div>
            </nav>
            <div className="main_container">
                {!showItems
                    ?
                    (
                        <div className="items-information">
                            <div id="venue" className="venue_container container_main">
                                <div className="text">
                                    <h1>Venue Room Selection</h1>
                                </div>
                                <div className="venue_selection">
                                  {venueItems.map((item, index) => (
                                    <div className="venue_main" key={index}>
                                      <div className="img">
                                        <img src={item.img} alt={item.name} />
                                      </div>
                                      <div className="text">{item.name}</div>
                                      <div>${item.cost}</div>
                                      <div className="button_container">
                                        {venueItems[index].name === AUDITORIUM ? (
                                          <>
                                          <button
                                            className={venueItems[index].quantity === 0 ? "btn-warning btn-disabled" : "btn-minus btn-warning"}
                                            onClick={() => handleRemoveFromCart(index)}
                                          >
                                            &#8211;
                                          </button>
                                          <span className="selected_count">
                                            {venueItems[index].quantity > 0 ? ` ${venueItems[index].quantity}` : "0"}
                                          </span>
                                          <button
                                            className={remainingAuditoriumQuantity === 0? "btn-success btn-disabled" : "btn-success btn-plus"}
                                            onClick={() => handleAddToCart(index)}
                                          >
                                            &#43;
                                          </button>
                                        </>
                                        ) : (
                                          <div className="button_container">
                                           <button
                                              className={venueItems[index].quantity ===0 ? " btn-warning btn-disabled" : "btn-warning btn-plus"}
                                              onClick={() => handleRemoveFromCart(index)}
                                            >
                                               &#8211;
                                            </button>
                                            <span className="selected_count">
                                              {venueItems[index].quantity > 0 ? ` ${venueItems[index].quantity}` : "0"}
                                            </span>
                                            <button
                                              className={venueItems[index].quantity === 10 ? " btn-success btn-disabled" : "btn-success btn-plus"}
                                              onClick={() => handleAddToCart(index)}
                                            >
                                             &#43;
                                            </button>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                                <div className="total_cost">Total Cost: ${venueTotalCost}</div>
                            </div>

                            {/*Necessary Add-ons - SECCIÓN COMPLETADA*/}
                            <div id="addons" className="venue_container container_main">
                                <div className="text">
                                    <h1> Add-ons Selection</h1>
                                </div>
                                <div className="addons_selection">
                                    {avItems.map((item, index) => (
                                        <div className="av_data venue_main" key={index}>
                                            <div className="img">
                                                <img src={item.img} alt={item.name} />
                                            </div>
                                            <div className="text"> {item.name} </div>
                                            <div> ${item.cost} </div>
                                            <div className="addons_btn">
                                                <button className="btn-warning" onClick={() => handleDecrementAvQuantity(index)}> &ndash; </button>
                                                <span className="quantity-value">{item.quantity}</span>
                                                <button className="btn-success" onClick={() => handleIncrementAvQuantity(index)}> &#43; </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="total_cost">Total Cost: ${avTotalCost}</div>
                            </div>

                            {/* Meal Section */}
                            <div id="meals" className="venue_container container_main">
                                <div className="text">
                                    <h1>Meals Selection</h1>
                                </div>
                                <div className="input-container venue_selection">
                                    <label htmlFor="numberOfPeople"><h3>Number of People:</h3></label>
                                    <input type="number" className="input_box5" id="numberOfPeople" value={numberOfPeople}
                                    onChange={(e) => {
                                    const value = parseInt(e.target.value);

                                    if (isNaN(value) || value < 1) {
                                        setNumberOfPeople(1);
                                    } else {
                                        setNumberOfPeople(value);
                                    }
                                }}
                                        min="1"
                                    />

                                </div>
                                <div className="meal_selection">
                                    {mealsItems.map((item, index) => (
                                    <div className="meal_item" key={index} style={{ padding: 15 }}>
                                        <div className="inner">
                                            <input type="checkbox" id={ `meal_${index}` }
                                                checked={ item.selected }
                                                onChange={() => handleMealSelection(index)}
                                            />
                                            <label htmlFor={`meal_${index}`}> {item.name} </label>
                                        </div>
                                        <div className="meal_cost">${item.cost}</div>
                                    </div>
                                 ))}

                                </div>
                                <div className="total_cost">Total Cost: {mealsTotalCost} </div>
                            </div>
                        </div>
                    ) : (
                    <div className="total_amount_detail">
                                                <div className="render_items">
                            <ItemsDisplay items={items} numberOfPeople={numberOfPeople} />
                        </div>

                        <TotalCost totalCosts={totalCosts} />
                    </div>
                    )
                }
            </div>
        </>
    );
};

export default ConferenceEvent;
