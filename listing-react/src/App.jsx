import { useState } from 'react'

const cars = [
  { id: 1, make: 'Toyota', model: 'Corolla Altis', price: 6350000 },
  { id: 2, make: 'Honda', model: 'City', price: 5100000 },
  { id: 3, make: 'Suzuki', model: 'Alto', price: 2950000 },
  { id: 4, make: 'Suzuki', model: 'Swift', price: 4600000 },
  { id: 5, make: 'Honda', model: 'Civic', price: 7900000 },
  { id: 6, make: 'Toyota', model: 'Yaris', price: 5300000 },
]

function CarCard({ car }) {
  console.log('CarCard', car.model)

  return (
    <li>
      <h3>{car.make} {car.model}</h3>
      <p>rs {car.price}</p>
    </li>
  )
}

function CarList({ cars }) {
  return (
    <ul>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </ul>
  )
}

function App() {
  const [make, setMake] = useState('')
  const shownCars = make ? cars.filter((car) => car.make === make) : cars

  return (
    <main>
      <h1>car listings</h1>

      <label>Make</label>
      <select value={make} onChange={(event) => setMake(event.target.value)}>
        <option value="">make</option>
        <option>Honda</option>
        <option>Suzuki</option>
        <option>Toyota</option>
      </select>

      <CarList cars={shownCars} />
    </main>
  )
}

export default App
