import { useEffect, useState } from 'react'

function App() {
  const [cars, setCars] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    let timeoutId;

    async function loadCars() {
      try {
        // assuming its rails API github pages don't allow hosting rails API
        const response = await fetch('cars.json', { signal: controller.signal })
        if (!response.ok) throw new Error(response.status)
        
        timeoutId = setTimeout(async () => {
          setCars(await response.json());
          setStatus('done');
        }, 3000);
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error')
      }
    }

    loadCars()
    return () => {
      controller.abort();
      clearInterval(timeoutId);
    }
  }, [])

  return (
    <main>
      <h1>Car Listings Admin</h1>

      {status === 'loading' && <p>Loading cars</p>}
      {status === 'error' && <p role="alert">Could not load the cars.</p>}
      {status === 'done' && cars.length === 0 && <p>No cars yet.</p>}
      {status === 'done' && cars.length > 0 && (
        <ul>
          {cars.map((car) => (
            <li key={car.id}>
              {car.make} {car.model}, PKR {car.price.toLocaleString('en-US')}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
