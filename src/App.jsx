import PoliticiansCard from "./components/PoliticiansCard";
import { useState, useEffect, useMemo, memo } from "react";

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [search, setSearch] = useState("");

  const URL = "http://localhost:3333/politicians";

  const Memorice = memo(PoliticiansCard);

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setPoliticians(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredPoliticians = useMemo(() => {
    return politicians.filter((politician) => {
      const isName = politician.name.toLocaleLowerCase().includes(search.toLocaleLowerCase());
      const isBio = politician.biography.toLocaleLowerCase().includes(search.toLocaleLowerCase());

      return isName || isBio;
    });
  }, [politicians, search]);

  return (
    <>
      <header className="text-center bg-info p-2">
        <h1>Lista dei politici</h1>
      </header>
      <div className="container pt-4 ">
        <div className="d-flex justify-content-center mb-3">
          <input
            placeholder="Cerca politici..."
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="d-flex flex-wrap">
          {filteredPoliticians.map((politician) => (
            <div className="p-2" key={politician.id}>
              <Memorice {...politician} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
