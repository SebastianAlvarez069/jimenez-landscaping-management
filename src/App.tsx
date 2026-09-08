import logo from './assets/Logo.svg'

const nav = ['Home', 'Commercial Services', 'Landscape Design', 'Maintenance', 'Gallery', 'Contact']

function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="grid grid-cols-3 items-center px-8 py-4">
        <div className="text-sm">
          <p className="text-gray-600">Proudly Serving</p>
          <p className="font-bold text-ink">
            Orange County
            <br />
            and Surrounding Areas
          </p>
          <p className="mt-1 text-gray-600">Since 2005</p>
        </div>

        <div className="flex justify-center">
          <img src={logo} alt="Jimenez Landscaping" className="h-36" />
        </div>

        <div className="text-right text-sm">
          <p className="text-gray-600">Call or Text</p>
          <a href="tel:7147096467" className="text-xl font-bold text-ink hover:text-brand">
            (714) 709-6467
          </a>
        </div>
      </header>

      <nav className="bg-brand">
        <div className="flex justify-center gap-8 px-8">
          {nav.map((item) => (
            <a key={item} href="#" className="py-4 text-sm font-bold text-white hover:underline">
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section className="bg-gray-200 px-8 py-24 text-center">
        <h1 className="text-4xl font-bold text-ink">
          Commercial Landscaping in Orange County
        </h1>
        <p className="mt-4 text-lg text-gray-700">
          Licensed and insured · Free estimates
        </p>
      </section>
    </div>
  )
}

export default App