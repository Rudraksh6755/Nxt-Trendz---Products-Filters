import './index.css'

const FiltersGroup = props => {
  const {
    searchInput,
    changeSearchInput,
    enterSearchInput,
    changeCategory,
    changeRating,
    clearFilters,
    categoryOptions,
    ratingsList,
  } = props

  const onChangeSearchInput = event => {
    changeSearchInput(event.target.value)
  }

  const onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      enterSearchInput()
    }
  }

  return (
    <div className="filters-group-container">
      {/* Search */}
      <input
        type="search"
        value={searchInput}
        onChange={onChangeSearchInput}
        onKeyDown={onKeyDownSearch}
        className="search-input"
        placeholder="Search"
      />

      {/* Categories */}
      <h1 className="filter-heading">Category</h1>
      <ul className="categories-list">
        {categoryOptions.map(each => (
          <li key={each.categoryId}>
            <p
              className="category-name"
              onClick={() => changeCategory(each.categoryId)}
            >
              {each.name}
            </p>
          </li>
        ))}
      </ul>

      {/* Ratings */}
      <h1 className="filter-heading">Rating</h1>
      <ul className="ratings-list">
        {ratingsList.map(each => (
          <li key={each.ratingId}>
            <button
              type="button"
              className="rating-button"
              onClick={() => changeRating(each.ratingId)}
            >
              <img
                src={each.imageUrl}
                alt={`rating ${each.ratingId}`}
                className="rating-img"
              />
              <span className="rating-text">& Up</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Clear Filters */}
      <button
        type="button"
        className="clear-filters-button"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup