import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function SelectedCity({ citiesList }) {
  const { cityLat } = useParams(); // город из URL
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Массив городов для дропдауна
  const cities = useMemo(() => {
    if (!citiesList?.cities) return [];
    return Object.entries(citiesList.cities).map(([key, city]) => ({
      key,
      name: city.cityName,
    }));
  }, [citiesList]);

  // Отфильтрованный список городов по поиску
  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Выбранный город по URL
  const selectedCity = cities.find(c => c.key === cityLat);

  return (
    <div className="selectCity_container">
      {/* Заголовок */}
      <div
        className="selectCity"
        onClick={() => setIsOpen(prev => !prev)}
      >
        {selectedCity ? selectedCity.name : "Выберите город"}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="selectCityOpen_container">
          {/* Поиск */}
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Поиск..."
            className="selectCityFind"
          />

          {/* Список городов */}
          <ul className="selectCityLists">
            {filteredCities.length > 0 ? (
              filteredCities.map(city => (
                <li
                  key={city.key}
                  className="selectCityItem"
                  onClick={() => setIsOpen(false)}
                >
                  <Link to={`/${city.key}`} className="selectCityLink">
                    {city.name}
                  </Link>
                </li>
              ))
            ) : (
              <li className="selectCityItem">Нет совпадений</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
