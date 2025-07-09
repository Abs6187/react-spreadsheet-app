import { useSpreadsheet } from './hooks/useSpreadsheet';
import { DataGrid } from './components/DataGrid';
import { TabBar } from './components/TabBar';

function App() {
  const {
    data,
    activeSheet,
    updateCell,
    addRow,
    addSheet,
    setActiveSheet,
  } = useSpreadsheet();

  return (
    <div className="h-screen flex flex-col bg-white font-sans">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-gray-200 rounded-sm flex items-center justify-center">
            <span className="text-gray-600 text-xs font-bold">Icon</span>
          </div>
          <span className="text-sm text-gray-500">WorkSpace &gt; Folder 2 &gt;</span>
          <h1 className="text-lg font-semibold text-gray-900">Spreadsheet 3</h1>
          <span className="text-gray-400">…</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search within sheet"
              className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
            <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400">Icon</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs">3</span>
            <span className="text-sm text-gray-700">John Doe</span>
            <img
              src="https://via.placeholder.com/32"
              alt="User Avatar"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Tool bar</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Hide fields</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Sort</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Filter</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Cell view</span>
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Import</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Export</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded">
            <span>Icon</span>
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm text-white bg-green-600 hover:bg-green-700 rounded">
            <span>Icon</span>
            <span>New Action</span>
          </button>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center space-x-2">
        <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-customBlue-100 text-customBlue-700 rounded">
          <span>Icon</span>
          <span>Q3 Financial Overview</span>
          <span>Icon</span>
        </button>
        <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded">
          <span>Icon</span>
          <span>ABC</span>
          <span>…</span>
        </button>
        <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-customPurple-100 text-customPurple-700 rounded">
          <span>Icon</span>
          <span>Answer a question</span>
          <span>…</span>
        </button>
        <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-customOrange-100 text-customOrange-700 rounded">
          <span>Icon</span>
          <span>Extract</span>
          <span>…</span>
        </button>
        <button className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center">
          <span className="text-gray-600">+</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <DataGrid
          rows={activeSheet.rows}
          onUpdateCell={updateCell}
          onAddRow={addRow}
        />
        <TabBar
          sheets={data.sheets}
          activeSheetId={data.activeSheetId}
          onSheetSelect={setActiveSheet}
          onAddSheet={addSheet}
        />
      </div>

      <footer className="bg-white border-t border-gray-200 text-center py-2 text-xs text-gray-500">
        Developed by MAYANK DAS Bairagi
      </footer>
    </div>
  );
}

export default App;
