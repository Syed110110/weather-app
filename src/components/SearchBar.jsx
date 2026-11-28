// Search bar component with a city input and Search button
function SearchBar({ city, setCity, onSearch, loading }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        aria-label="City name"
      />
      <button type="submit" disabled={loading}>
        Search
      </button>
    </form>
  );
}

export default SearchBar;

