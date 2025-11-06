import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [catList, setCatList] = useState([]);
  const [isLoading, setLoading] = useState(true);

  function fetchCatList() {
    fetch(`https://api.thecatapi.com/v1/images/search?limit=10&has_breeds=1`)
      .then((res) => res.json())
      .then((data) => {
        setCatList(data);

        const fetchPromises = data.map((cat) => {
          return fetch(`https://api.thecatapi.com/v1/images/${cat.id}`).then((res) => {
            return res.json();
          });
        });

        return Promise.all(fetchPromises);
      })
      .then((newData) => {
        setCatList(newData);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchCatList();
  }, []);

  if (isLoading) return <p>Loading...</p>;

  const currentCat = 0;

  const catImage = catList[currentCat].url;
  // const catInfo = `https://api.thecatapi.com/v1/images/${catList[0].id}`;
  // console.log(catInfo);

  return (
    <>
      <header>
        <h1>Cat Types</h1>
      </header>
      <main className="main">
        <section className="image">
          <img src={catImage} alt="" />
        </section>
        <section className="">
          <ul>
            <li>name:</li>
            <li>weight:</li>
            <li>life_span:</li>
            <li>temperament:</li>
            <li>origin:</li>
            <li>wikipedia:</li>
          </ul>
        </section>

        <button type="button">Next cat</button>
        <button type="button">previous cat</button>
      </main>
    </>
  );
}

export default App;
