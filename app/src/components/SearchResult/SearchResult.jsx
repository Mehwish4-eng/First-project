import styled from "styled-components";
import { BASE_URL, Button } from "../../App";

const SearchResult = ({ data }) => {
    return (
        <FoodCartContainer>
            <FoodCards>
                {data?.map(({ name, image, text, price }) => (
                    <FoodCard key={name}>
                        <div className="food-image">
                            <img src={BASE_URL + image} alt={name} />
                        </div>

                        <div className="food-info">
                            <div className="info">
                                <h3>{name}</h3>
                                <p>{text}</p>
                            </div>
                            <Button>${price.toFixed(2)}</Button>
                        </div>
                    </FoodCard>
                ))}
            </FoodCards>
        </FoodCartContainer>
    );
};

export default SearchResult;

// ---------- STYLES ----------

const FoodCartContainer = styled.section`
  background-image: url("/bg.png");
  background-size: cover;
  background-position: center;
  min-height: calc(100vh - 200px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px;
`;

const FoodCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
  width: 100%;
  max-width: 1000px;
  margin-top: 3%;
`;

const FoodCard = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  padding: 8px;
  border-radius: 15px;

  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);

  .food-image img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
  }

  .food-info {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: end;
    margin-top: 10px
  }

  .food-info h3 {
    margin: 0;
    font-size: 16px;
    font-weight: bold;
    color: white;
  }

  .food-info p {
    margin: 0;
    font-size: 15px;
    color: #ddd;
  }
`;

