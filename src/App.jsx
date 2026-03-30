import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [countries, setCountries] = useState([]); 
  const [search, setSearch] = useState(""); 

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags")
      .then(res => res.json())
      .then(data => setCountries(data));
  }, []);


  const result = countries.filter(country =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Flags</h1>

      <input type="text" placeholder="Search countries flags" value={search} onChange={(e) => setSearch(e.target.value)} />

      <ul>
        {result.map((item, index) => (
          <li key={index}>
            <img src={item.flags.png} width="120" alt="" />
            <h3>{item.name.common}</h3>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;



//useState - bu React hook bo'lib, komponent ichida holatni (state) boshqarish uchun ishlatiladi.
//useState yordamida biz komponent ichida o'zgaruvchan ma'lumotlarni saqlay olamiz va ularni yangilashimiz mumkin.
//useEffect rect hook , komponent ishlaganda bajarilish kerak bolgan qoshimcha ishni bajaradi.
//Masalan, komponent ochilganda serverdan malumot olib kelish kerak bolsa useEffect ishlatiladi.
//Bajaradigan ishlar asinxron bolishi mumkin, shuning uchun fetch bilan ishlaganda .then ishlatiladi.
//Bajaradigan ishi komponent 1 marta ekranga chiqqanda kodni ishga tushiradi.






