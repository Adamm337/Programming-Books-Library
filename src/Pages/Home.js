import { useState } from "react";
import "./Home.css";

const books = [
  { id: 1, title: "Clean Code", author: "Mohammad", year: 2008, price: 30 },
  { id: 2, title: "Eloquent JavaScript", author: "Adam", year: 2018, price: 25 },
  { id: 3, title: "Python Crash Course", author: "Aymen", year: 2019, price: 28 },
  { id: 4, title: "React Guide", author: "Bashar", year: 2021, price: 220 },
  { id: 5, title: "Algorithms", author: "Muna", year: 2009, price: 40 },
  { id: 6, title: "Design Patterns", author: "Gamma", year: 1994, price: 35 },
  { id: 7, title: "Refactoring", author: "Ali", year: 2018, price: 32 },
  { id: 8, title: "You Don't Know JS", author: "Ahmad", year: 2020, price: 27 },
  { id: 9, title: "Pragmatic Programmer", author: "Asharf", year: 1999, price: 33 },
  { id: 10, title: "JavaScript Basics", author: "John", year: 2022, price: 20 },
];

function Home() {
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("none");

  let filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  if (sortType === "title-asc") {
    filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortType === "title-desc") {
    filteredBooks.sort((a, b) => b.title.localeCompare(a.title));
  }

  return (
    <div className="app">
      
      <h1 className="title">Programming Books Library</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search book or author..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSortType(e.target.value)}>
          <option value="none">No Sort</option>
          <option value="title-asc">Title A-Z</option>
          <option value="title-desc">Title Z-A</option>
   
        </select>
      </div>

      <div className="books">
        {filteredBooks.map((book) => (
          <div className="card" key={book.id}>
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Year: {book.year}</p>
            <p>Price: ${book.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;