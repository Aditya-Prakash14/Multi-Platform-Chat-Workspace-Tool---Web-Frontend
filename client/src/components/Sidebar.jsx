import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ workspaces, onCreateWorkspace }) => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="p-4">
        <h2 className="text-xl font-bold mb-6">Workspaces</h2>
        
        <button
          onClick={onCreateWorkspace}
          className="w-full mb-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition flex items-center justify-center"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          New Workspace
        </button>

        <div className="space-y-1">
          {workspaces.map((workspace) => {
            const isActive = location.pathname.includes(workspace.id);
            return (
              <Link
                key={workspace.id}
                to={`/workspace/${workspace.id}`}
                className={`block px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-indigo-600'
                    : 'hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold mr-3">
                    {workspace.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{workspace.name}</p>
                    <p className="text-xs text-gray-400">
                      {workspace._count?.channels || 0} channels
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
