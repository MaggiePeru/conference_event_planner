import PropTypes from "prop-types";
import "./TotalCost.css";

const TotalCost = ({ totalCosts }) => {
  const total = totalCosts.venue + totalCosts.av + totalCosts.meals;

  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          <h3 className="preheading">Total cost for the event</h3>
        </div>
        <div>
          <h2 id="pre_fee_cost_display" className="price">
            ${total}
          </h2>
          <ul>
            <li>Venue: ${totalCosts.venue}</li>
            <li>Add-ons: ${totalCosts.av}</li>
            <li>Meals: ${totalCosts.meals}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

TotalCost.propTypes = {
  totalCosts: PropTypes.shape({
    venue: PropTypes.number.isRequired,
    av: PropTypes.number.isRequired,
    meals: PropTypes.number.isRequired,
  }).isRequired,
};

export default TotalCost;
