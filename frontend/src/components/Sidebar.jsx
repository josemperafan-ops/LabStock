import {
  Link,
  useLocation,
} from 'react-router-dom'

export default function Sidebar() {

  const location = useLocation()

  const links = [

    {
      name: 'Dashboard',
      path: '/dashboard',
    },

    {
      name: 'Equipos',
      path: '/equipment',
    },

    {
      name: 'Préstamos',
      path: '/loans',
    },

  ]

  return (

    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold text-blue-400">
        LabStock
      </h1>

      <nav className="mt-10 space-y-2">

        {
          links.map((link) => (

            <Link
              key={link.path}
              to={link.path}
              className={`
                block p-3 rounded-lg transition
                ${
                  location.pathname === link.path
                    ? 'bg-blue-600'
                    : 'hover:bg-gray-800'
                }
              `}
            >
              {link.name}
            </Link>

          ))
        }

      </nav>

    </aside>

  )

}