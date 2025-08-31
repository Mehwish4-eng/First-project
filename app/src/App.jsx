import { useEffect, useState } from 'react';
import styled from 'styled-components'
import SearchResult from './components/SearchResult/SearchResult';



export const BASE_URL = "http://localhost:9000";

const App = () => {

  const [data, setData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setloading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBtn, setSelectedBtn] = useState("all");



  useEffect(() => {
    const fetchFoodData = async () => {


      setloading(true);

      try {
        const response = await fetch(BASE_URL);

        const json = await response.json();

        setData(json);
        setFilteredData(json);
        setloading(false);

      } catch (error) {
        setError("Unable to fetch data");
      }
    };
    fetchFoodData();
  }, [])

  const searchFood = (e) => {
    const searchValue = e.target.value

    console.log(searchValue);

    if (searchValue === "") {
      setFilteredData(null);
    }

    const filter = data?.filter((food) =>
      food.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setFilteredData(filter);

  };

  const filterFood = (type) => {
    if (type === "all") {
      setFilteredData(data)
      setSelectedBtn("all");
      return;
    }

    const filter = data?.filter((food) =>
      food.type.toLowerCase().includes(type.toLowerCase())
    );

    setFilteredData(filter)
    setSelectedBtn(type)


  }



  if (error) return <div>{error}</div>;
  if (loading) return <div>loading...</div>;


  return (
    <>
      <Container>
        <TopContainer>
          <div className="logo">
            <img src="/Foody Zone.svg" alt="foody zone" />
          </div>

          <div className="search">
            <input onChange={searchFood} placeholder="Search Food" />
          </div>
        </TopContainer>

        <FilterContainer>
          <Button onClick={() => filterFood("all")}>All</Button>
          <Button onClick={() => filterFood("BreakFast")}>BreakFast</Button>
          <Button onClick={() => filterFood("Lunch")}>Lunch</Button>
          <Button onClick={() => filterFood("Dinner")}>Dinner</Button>
        </FilterContainer> 
      </Container>

      <SearchResult data={filteredData} />
    </>
  )

};

export default App;

const Container = styled.div`
max-width: 1200px;
margin: 0 auto;
`;
const TopContainer = styled.section`
  min-height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;
  flex-wrap: wrap; /* line break allow */

  .logo img {
    max-height: 50px;
  }

  .search {
    flex: 1;
    display: flex;
    justify-content: flex-end;
    margin-top: 10px;

    input {
      background-color: transparent;
      border: 2px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
      width: 250px;
      max-width: 100%;
      
    }
  }

  /* 📱 Mobile view (max-width: 768px) */
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;

    .search {
      width: 100%;
      justify-content: center;
      margin-top: 15px;

      input {
        width: 90%;
      }
    }
  }
`;


const FilterContainer = styled.section`
 display: flex;
 justify-content:center;
 gap:12px;
 padding-bottom: 25px;
 `;

export const Button = styled.button`
 background: transparent;
 border-radius: 5px;
 padding: 6px 10px;
 border: 1px solid red;
 color:white;
 cursor: pointer;
 &:hover{
  background-color: #e31c1cff;
  border: 1px solid white;
 }
 `;

