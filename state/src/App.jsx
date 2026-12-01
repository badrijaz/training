import { useState } from 'react'

const startingCars = [
  { id: 1, make: 'Toyota', model: 'Corolla Altis', price: 6350000, favourite: false },
  { id: 2, make: 'Honda', model: 'City', price: 5100000, favourite: false },
  { id: 3, make: 'Suzuki', model: 'Alto', price: 2950000, favourite: false },
]

function CarCard({ car, onToggle }) {
  return (
    <li>
      {car.make} {car.model}, rs {car.price.toLocaleString('en-US')}{' '}
      <button aria-pressed={car.favourite} onClick={() => onToggle(car.id)}>
        {car.favourite ? 'FAVORITED' : ''} Favourite
      </button>
    </li>
  )
}

function App() {
  const [cars, setCars] = useState(startingCars)
  const [sortOrder, setSortOrder] = useState('low')
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [price, setPrice] = useState('')
  const [error, setError] = useState('')

  function toggleFavourite(id) {
    setCars((current) =>
      current.map((car) => (car.id === id ? { ...car, favourite: !car.favourite } : car))
    )
  }

  function addCar(event) {
    event.preventDefault()
    if (!make.trim() || !model.trim() || !(Number(price) > 0)) {
      setError('Fill in make, model and a price above 0.')
      return
    }
    const newCar = { id: Date.now(), make, model, price: Number(price), favourite: false }
    setCars((current) => [...current, newCar])
    setMake('')
    setModel('')
    setPrice('')
    setError('')
  }

  const sortedCars = [...cars].sort((a, b) =>
    sortOrder === 'low' ? a.price - b.price : b.price - a.price
  )

  return (
    <main>
      <h1>listing admin</h1>

      <label htmlFor="sort">sort by price</label>
      <select id="sort" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
        <option value="low">lowest first</option>
        <option value="high">Highest first</option>
      </select>

      <ul>
        {sortedCars.map((car) => (
          <CarCard key={car.id} car={car} onToggle={toggleFavourite} />
        ))}
      </ul>

      <h2>Add car</h2>
      <form onSubmit={addCar}>
        <label htmlFor="new-make">Make</label>
        <input id="new-make" value={make} onChange={(event) => setMake(event.target.value)} />

        <label htmlFor="new-model">Model</label>
        <input id="new-model" value={model} onChange={(event) => setModel(event.target.value)} />

        <label htmlFor="new-price">Price (PKR)</label>
        <input id="new-price" type="number" value={price} onChange={(event) => setPrice(event.target.value)} />

        <button type="submit">Add car</button>
        {error && <p role="alert">{error}</p>}
      </form>
    </main>
  )
}

export default App
